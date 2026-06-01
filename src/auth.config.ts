import dotenv from "dotenv";
import { Strategy as GoogleStrategy, Profile } from "passport-google-oauth20";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import jwt from "jsonwebtoken";

import { prisma } from "./db.config.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const GOOGLE_CLIENT_ID = process.env.PASSPORT_GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.PASSPORT_GOOGLE_CLIENT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET 환경변수가 없습니다.");
}

if (!GOOGLE_CLIENT_ID) {
  throw new Error("PASSPORT_GOOGLE_CLIENT_ID 환경변수가 없습니다.");
}

if (!GOOGLE_CLIENT_SECRET) {
  throw new Error("PASSPORT_GOOGLE_CLIENT_SECRET 환경변수가 없습니다.");
}

/**
 * Google Cloud Console에 등록한 Redirect URI와 같아야 합니다.
 *
 * 예:
 * http://localhost:3000/oauth2/callback/google
 */
const GOOGLE_CALLBACK_URL =
  process.env.PASSPORT_GOOGLE_CALLBACK_URL ??
  `http://localhost:${process.env.PORT ?? 3000}/oauth2/callback/google`;

/**
 * 1. Access Token 생성
 */
export const generateAccessToken = (user: { id: number; email: string }) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );
};

/**
 * 2. Refresh Token 생성
 */
export const generateRefreshToken = (user: { id: number }) => {
  return jwt.sign(
    {
      id: user.id,
    },
    JWT_SECRET,
    {
      expiresIn: "14d",
    }
  );
};

/**
 * 3. Google 로그인 후 유저 조회/생성 로직
 */
const googleVerify = async (profile: Profile) => {
  const email = profile.emails?.[0]?.value;

  if (!email) {
    throw new Error("Google 프로필에 이메일이 없습니다.");
  }

  let user = await prisma.user.findFirst({
    where: {
      email,
    },
  });

  if (!user) {
    user = await prisma.user.create({
    data: {
        email,
        name: profile.displayName ?? email.split("@")[0],

        gender: "male",

        // schema.prisma에서 birth가 DateTime이면 이걸 써야 함
        birth: new Date("2000-01-01"),

        // User 모델에서 password가 필수라면 임시값 필요
        password: "google-oauth-user",

        address: "서울특별시 강남구 테헤란로 123",
        detailAddress: "101동 202호",
        phoneNumber: "010-1234-5678",

        // preferences는 schema에 따라 다름
        // preferences: [1, 2, 3],
    },
    });
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
};

/**
 * 4. Google OAuth Strategy
 */
export const googleStrategy = new GoogleStrategy(
  {
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: GOOGLE_CALLBACK_URL,
  },
  async (_accessToken, _refreshToken, profile, done) => {
    try {
      const user = await googleVerify(profile);

      const tokens = {
        accessToken: generateAccessToken(user),
        refreshToken: generateRefreshToken(user),
      };

      return done(null, tokens);
    } catch (err) {
      return done(err as Error, false);
    }
  }
);

/**
 * 5. JWT 검증 Strategy
 */
export const jwtStrategy = new JwtStrategy(
  {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET,
  },
  async (payload: { id: number; email: string }, done) => {
    try {
      const user = await prisma.user.findFirst({
        where: {
          id: payload.id,
        },
      });

      if (!user) {
        return done(null, false);
      }

      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  }
);