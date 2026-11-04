import { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import {
  clearSessionCookie,
  publicUserSelect,
  setSessionCookie,
  signSession,
} from '../../lib/auth.js';
import { HttpError } from '../../lib/http-error.js';
import { prisma } from '../../lib/prisma.js';
import { authLimiter } from '../../middleware/rate-limit.js';
import { CLASS_OPTIONS, DISTRICT_OPTIONS, TN_DISTRICTS } from '../../lib/tamil-nadu.js';
import { indianMobile } from '../leads/leads.schema.js';

export const authRouter = Router();

const email = z.string().trim().toLowerCase().email('Enter a valid email').max(120);
const password = z
  .string()
  .min(8, 'Use at least 8 characters')
  .max(72) // bcrypt only uses the first 72 bytes
  .refine((v) => /[A-Za-z]/.test(v) && /\d/.test(v), 'Use letters and numbers');

/**
 * Registration = account + the three-step counselling form, saved together.
 * `leadId` is the free-guidance request the student just sent, so it is linked instead of duplicated.
 */
const signupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email,
  password,
  phone: indianMobile,
  classLevel: z.enum(CLASS_OPTIONS),
  district: z.enum(DISTRICT_OPTIONS),
  interest: z.string().trim().min(1).max(60),
  cutoff: z.coerce.number().min(0).max(200).optional(),
  message: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .transform((v) => v || undefined),
  mode: z.enum(['phone', 'video', 'office']).default('phone'),
  preferredTime: z.enum(['morning', 'afternoon', 'evening']).optional(),
  leadId: z.string().trim().max(40).optional(),
});

const PROFILE_CLASSES = ['class10', 'class11', 'class12'] as const;
const isProfileClass = (v: string): v is (typeof PROFILE_CLASSES)[number] =>
  (PROFILE_CLASSES as readonly string[]).includes(v);
const isTnDistrict = (v: string) => (TN_DISTRICTS as readonly string[]).includes(v);
/** A free-guidance request can only be claimed shortly after it was sent. */
const LEAD_CLAIM_WINDOW_MS = 24 * 60 * 60 * 1000;

const loginSchema = z.object({ email, password: z.string().min(1).max(72) });

// Compared against when the email is unknown, so both paths take similar time.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password-1', 12);

authRouter.post('/signup', authLimiter, async (req, res) => {
  const input = signupSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(input.password, 12);
  const counselling = {
    email: input.email,
    district: input.district,
    classLevel: input.classLevel,
    message: input.message,
    preferredTime: input.preferredTime,
    meta: { interest: input.interest, cutoff: input.cutoff, mode: input.mode },
  };
  try {
    // One transaction: the unique email index decides concurrent sign-ups, and a failure leaves nothing behind.
    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          name: input.name,
          email: input.email,
          phone: input.phone,
          passwordHash,
          role: 'student',
          profile: {
            create: {
              classLevel: isProfileClass(input.classLevel) ? input.classLevel : null,
              district: isTnDistrict(input.district) ? input.district : null,
              interests: [input.interest],
              cutoff: input.cutoff,
            },
          },
        },
        select: publicUserSelect,
      });
      // Claim the request sent from "Get Free Career Guidance" only if it is unclaimed, recent and
      // carries the same mobile number — otherwise anyone could attach someone else's request.
      const claimed = input.leadId
        ? await tx.lead.updateMany({
            where: {
              id: input.leadId,
              type: 'counselling',
              userId: null,
              phone: input.phone,
              createdAt: { gt: new Date(Date.now() - LEAD_CLAIM_WINDOW_MS) },
            },
            data: { ...counselling, userId: created.id },
          })
        : { count: 0 };
      if (claimed.count === 0) {
        await tx.lead.create({
          data: {
            ...counselling,
            type: 'counselling',
            name: input.name,
            phone: input.phone,
            source: 'registration',
            userId: created.id,
          },
        });
      }
      return created;
    });
    setSessionCookie(res, signSession(user));
    res.status(201).json({ user });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
      throw new HttpError(409, 'An account with this email already exists. Please log in.');
    }
    throw e;
  }
});

authRouter.post('/login', authLimiter, async (req, res) => {
  const { email: mail, password: pass } = loginSchema.parse(req.body);
  const found = await prisma.user.findUnique({ where: { email: mail } });
  const ok = await bcrypt.compare(pass, found?.passwordHash ?? DUMMY_HASH);
  if (!found || !ok) throw new HttpError(401, 'Email or password is incorrect');

  const user = {
    id: found.id,
    email: found.email,
    name: found.name,
    phone: found.phone,
    role: found.role,
  };
  setSessionCookie(res, signSession(user));
  res.json({ user });
});

authRouter.post('/logout', (_req, res) => {
  clearSessionCookie(res);
  res.status(204).end();
});

/** The signed-in user, or `{ user: null }` — never a 401, so the site can call it freely. */
authRouter.get('/me', (req, res) => {
  res.json({ user: req.user ?? null });
});
