import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/app/models/User";
import Company from "@/app/models/Company";
import bcrypt from "bcryptjs";
import { Account, User as AuthUser, getServerSession } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { sendEmailVerify } from "./mailer";
import {
  GetServerSidePropsContext,
  NextApiRequest,
  NextApiResponse,
} from "next";
import { cookies } from "next/headers";
import mongoose from "mongoose";
import { is } from "date-fns/locale";

export const authOptions: any = {
  pages: {
    error: "/client/error",
  },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any) {
        try {
          const user = await User.findOne({ email: credentials.email });
          if (user) {
            const isPasswordCorrect = await bcrypt.compare(
              credentials.password,
              user.password,
            );
            if (isPasswordCorrect) {
              return user;
            }
          }
        } catch (err: any) {
          throw new Error(err);
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn({ user, account }: { user: AuthUser; account: Account }) {
      if (account?.provider == "credentials") {
        const u = await User.findOne({ email: user.email });
        u.lastAccess = new Date();
        await u.save();
        if (!u.isVerified) {
          throw new Error("UserNotVerified");
        }
        return true;
      }
      if (account?.provider == "google") {
        const cookieStore = cookies();
        const user_marketing = cookieStore.get("marketing");
        const company = cookieStore.get("company");
        const existingUser = await User.findOne({ email: user.email });
        if (!existingUser) {
          const res = await newGoogleUser(
            cookieStore,
            company,
            user,
            user_marketing,
          );
          return res;
        }
        existingUser.lastAccess = new Date();
        await existingUser.save();
        return true;
      }
    },
    async session({ user, session }: { user: AuthUser; session: any }) {
      const dbUser = await User.findOneAndUpdate(
        { email: session.user.email },
        { lastAccess: new Date() },
        { new: true },
      );
      const company = await Company.findOne({
        _id: dbUser.company,
      });
      session.user.role = dbUser.role;
      session.user._id = dbUser._id;
      session.user.surname = dbUser.lastName;
      session.user.name = dbUser.firstName;
      session.user.completedOnboarding = dbUser.completedOnboarding;
      session.user.language = dbUser.language;
      session.user.company = dbUser.company;
      session.user.company_ai = company.has_user_ai;
      return session;
    },
  },
};

export function auth(
  ...args:
    | [GetServerSidePropsContext["req"], GetServerSidePropsContext["res"]]
    | [NextApiRequest, NextApiResponse]
    | []
) {
  return getServerSession(...args, authOptions);
}

async function newGoogleUser(
  cookieStore: any,
  company: any,
  user: any,
  user_marketing: any,
) {
  let first_user = false;
  // utente che si sta registrando con google dalla pagina di login
  if (company == null) {
    cookieStore.delete("company");
    cookieStore.delete("marketing");
    return true;
  }

  // check if the user already exists
  const existingUser = await User.findOne({ email: user.email });
  if (existingUser) {
    cookieStore.delete("company");
    cookieStore.delete("marketing");
    throw new Error("EmailAlreadyInUse");
  }

  // controllo se l'azienda esiste
  const companyID = new mongoose.Types.ObjectId(company.value);
  const company_db = await Company.findOne({
    _id: companyID,
  });
  // codice azienda non valido o azieda non trovata
  if (!company_db) {
    cookieStore.delete("company");
    cookieStore.delete("marketing");
    throw new Error("CompanyNotFound");
  }

  if (company_db.activeUsers === 0) {
    first_user = true;
  }

  company_db.activeUsers += 1;
  const activeUser = company_db.activeUsers;
  if (activeUser > company_db.numberOfUsers) {
    cookieStore.delete("company");
    cookieStore.delete("marketing");
    throw new Error("CompanyMaxUsers");
  }
  await company_db.save();

  const newUser = new User({
    email: user.email,
    marketing: {
      accepted: user_marketing?.value === "false",
      date: new Date(),
    },
    company: company.value,
    isVerified: true,
  });

  if (first_user) {
    newUser.role = "A";
  }
  if (company.consulting === true) {
    newUser.role = "C";
  }

  await newUser.save();
  cookieStore.delete("company");
  cookieStore.delete("marketing");
  return true;
}
