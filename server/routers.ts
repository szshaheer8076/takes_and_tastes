import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Restaurant routes
  restaurants: router({
    list: publicProcedure.query(async () => {
      return db.getAllRestaurants();
    }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getRestaurantById(input.id);
      }),

    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(1).max(255),
          description: z.string().optional(),
          logo: z.string().optional(),
          rating: z.number().optional(),
          deliveryTime: z.number().optional(),
          deliveryFee: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return db.createRestaurant({
          name: input.name,
          description: input.description,
          logo: input.logo,
          rating: input.rating || 0,
          deliveryTime: input.deliveryTime || 30,
          deliveryFee: input.deliveryFee || 0,
          isActive: 1,
        });
      }),
  }),

  // Menu Items routes
  menuItems: router({
    getByRestaurant: publicProcedure
      .input(z.object({ restaurantId: z.number() }))
      .query(async ({ input }) => {
        return db.getMenuItemsByRestaurant(input.restaurantId);
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getMenuItemById(input.id);
      }),

    create: publicProcedure
      .input(
        z.object({
          restaurantId: z.number(),
          name: z.string().min(1).max(255),
          description: z.string().optional(),
          price: z.number(),
          image: z.string().optional(),
          category: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        return db.createMenuItem({
          restaurantId: input.restaurantId,
          name: input.name,
          description: input.description,
          price: input.price,
          image: input.image,
          category: input.category,
          isAvailable: 1,
        });
      }),
  }),

  // Orders routes
  orders: router({
    create: protectedProcedure
      .input(
        z.object({
          restaurantId: z.number(),
          items: z.string(),
          subtotal: z.number(),
          deliveryFee: z.number(),
          tax: z.number(),
          totalPrice: z.number(),
          deliveryAddress: z.string().optional(),
          specialInstructions: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return db.createOrder({
          userId: ctx.user.id,
          restaurantId: input.restaurantId,
          items: input.items,
          subtotal: input.subtotal,
          deliveryFee: input.deliveryFee,
          tax: input.tax,
          totalPrice: input.totalPrice,
          status: "pending",
          deliveryAddress: input.deliveryAddress,
          specialInstructions: input.specialInstructions,
        });
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserOrders(ctx.user.id);
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getOrderById(input.id);
      }),

    updateStatus: protectedProcedure
      .input(z.object({ id: z.number(), status: z.string() }))
      .mutation(async ({ input }) => {
        return db.updateOrderStatus(input.id, input.status);
      }),
  }),
});

export type AppRouter = typeof appRouter;
