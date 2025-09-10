import type { Handler, Input, MiddlewareHandler } from "hono";
import type { BlankInput, BlankSchema, TypedResponse } from "hono/types";

import type { Prettify } from "@/types";

export interface AppBindings {
  Variables: {
    name: "Oliver!";
  };
}

export type InferInput<T extends MiddlewareHandler<any, any, any>> =
  T extends MiddlewareHandler<any, any, infer I> ? I : never;

export type AsyncHandlerResponse<T> = Promise<TypedResponse<T>>;
export type RouteHandler<Res> = Handler<
  AppBindings,
  any,
  BlankInput,
  AsyncHandlerResponse<Res>
>;
export type RouteHandlerWithInput<
  I extends Input = BlankSchema,
  Res = any
> = Handler<AppBindings, any, I, AsyncHandlerResponse<Res>>;

export interface Metadata<T extends string = string> {
  accessor: T;
  label: string;
  description: string;
  imageUrl: string;
}
