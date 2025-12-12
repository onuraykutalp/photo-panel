
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Table
 * 
 */
export type Table = $Result.DefaultSelection<Prisma.$TablePayload>
/**
 * Model Photo
 * 
 */
export type Photo = $Result.DefaultSelection<Prisma.$PhotoPayload>
/**
 * Model PrintedPhoto
 * 
 */
export type PrintedPhoto = $Result.DefaultSelection<Prisma.$PrintedPhotoPayload>
/**
 * Model CashRegister
 * 
 */
export type CashRegister = $Result.DefaultSelection<Prisma.$CashRegisterPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  ADMIN: 'ADMIN',
  PHOTOGRAPHER: 'PHOTOGRAPHER',
  SALESMAN: 'SALESMAN',
  PRINTER: 'PRINTER',
  CLIENT: 'CLIENT'
};

export type Role = (typeof Role)[keyof typeof Role]


export const PaymentType: {
  Cash: 'Cash',
  Credit: 'Credit'
};

export type PaymentType = (typeof PaymentType)[keyof typeof PaymentType]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type PaymentType = $Enums.PaymentType

export const PaymentType: typeof $Enums.PaymentType

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  T extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof T ? T['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<T['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<T, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<'extends', Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.table`: Exposes CRUD operations for the **Table** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tables
    * const tables = await prisma.table.findMany()
    * ```
    */
  get table(): Prisma.TableDelegate<ExtArgs>;

  /**
   * `prisma.photo`: Exposes CRUD operations for the **Photo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Photos
    * const photos = await prisma.photo.findMany()
    * ```
    */
  get photo(): Prisma.PhotoDelegate<ExtArgs>;

  /**
   * `prisma.printedPhoto`: Exposes CRUD operations for the **PrintedPhoto** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PrintedPhotos
    * const printedPhotos = await prisma.printedPhoto.findMany()
    * ```
    */
  get printedPhoto(): Prisma.PrintedPhotoDelegate<ExtArgs>;

  /**
   * `prisma.cashRegister`: Exposes CRUD operations for the **CashRegister** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CashRegisters
    * const cashRegisters = await prisma.cashRegister.findMany()
    * ```
    */
  get cashRegister(): Prisma.CashRegisterDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql

  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.15.0
   * Query Engine version: 12e25d8d06f6ea5a0252864dd9a03b1bb51f3022
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */

  /**
   * From https://github.com/sindresorhus/type-fest/
   * Matches a JSON object.
   * This type can be useful to enforce some input to be JSON-compatible or as a super-type to be extended from. 
   */
  export type JsonObject = {[Key in string]?: JsonValue}

  /**
   * From https://github.com/sindresorhus/type-fest/
   * Matches a JSON array.
   */
  export interface JsonArray extends Array<JsonValue> {}

  /**
   * From https://github.com/sindresorhus/type-fest/
   * Matches any valid JSON value.
   */
  export type JsonValue = string | number | boolean | JsonObject | JsonArray | null

  /**
   * Matches a JSON object.
   * Unlike `JsonObject`, this type allows undefined and read-only properties.
   */
  export type InputJsonObject = {readonly [Key in string]?: InputJsonValue | null}

  /**
   * Matches a JSON array.
   * Unlike `JsonArray`, readonly arrays are assignable to this type.
   */
  export interface InputJsonArray extends ReadonlyArray<InputJsonValue | null> {}

  /**
   * Matches any valid value that can be used as an input for operations like
   * create and update as the value of a JSON field. Unlike `JsonValue`, this
   * type allows read-only arrays and read-only object properties and disallows
   * `null` at the top level.
   *
   * `null` cannot be used as the value of a JSON field because its meaning
   * would be ambiguous. Use `Prisma.JsonNull` to store the JSON null value or
   * `Prisma.DbNull` to clear the JSON value and set the field to the database
   * NULL value instead.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-by-null-values
   */
  export type InputJsonValue = string | number | boolean | InputJsonObject | InputJsonArray | { toJSON(): unknown }

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Table: 'Table',
    Photo: 'Photo',
    PrintedPhoto: 'PrintedPhoto',
    CashRegister: 'CashRegister'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }


  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs}, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    meta: {
      modelProps: 'user' | 'table' | 'photo' | 'printedPhoto' | 'cashRegister'
      txIsolationLevel: Prisma.TransactionIsolationLevel
    },
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>,
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>,
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Table: {
        payload: Prisma.$TablePayload<ExtArgs>
        fields: Prisma.TableFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TableFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TableFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>
          }
          findFirst: {
            args: Prisma.TableFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TableFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>
          }
          findMany: {
            args: Prisma.TableFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>[]
          }
          create: {
            args: Prisma.TableCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>
          }
          createMany: {
            args: Prisma.TableCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.TableDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>
          }
          update: {
            args: Prisma.TableUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>
          }
          deleteMany: {
            args: Prisma.TableDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.TableUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.TableUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$TablePayload>
          }
          aggregate: {
            args: Prisma.TableAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateTable>
          }
          groupBy: {
            args: Prisma.TableGroupByArgs<ExtArgs>,
            result: $Utils.Optional<TableGroupByOutputType>[]
          }
          count: {
            args: Prisma.TableCountArgs<ExtArgs>,
            result: $Utils.Optional<TableCountAggregateOutputType> | number
          }
        }
      }
      Photo: {
        payload: Prisma.$PhotoPayload<ExtArgs>
        fields: Prisma.PhotoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PhotoFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PhotoFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>
          }
          findFirst: {
            args: Prisma.PhotoFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PhotoFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>
          }
          findMany: {
            args: Prisma.PhotoFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>[]
          }
          create: {
            args: Prisma.PhotoCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>
          }
          createMany: {
            args: Prisma.PhotoCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.PhotoDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>
          }
          update: {
            args: Prisma.PhotoUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>
          }
          deleteMany: {
            args: Prisma.PhotoDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.PhotoUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.PhotoUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PhotoPayload>
          }
          aggregate: {
            args: Prisma.PhotoAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregatePhoto>
          }
          groupBy: {
            args: Prisma.PhotoGroupByArgs<ExtArgs>,
            result: $Utils.Optional<PhotoGroupByOutputType>[]
          }
          count: {
            args: Prisma.PhotoCountArgs<ExtArgs>,
            result: $Utils.Optional<PhotoCountAggregateOutputType> | number
          }
        }
      }
      PrintedPhoto: {
        payload: Prisma.$PrintedPhotoPayload<ExtArgs>
        fields: Prisma.PrintedPhotoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PrintedPhotoFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PrintedPhotoFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>
          }
          findFirst: {
            args: Prisma.PrintedPhotoFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PrintedPhotoFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>
          }
          findMany: {
            args: Prisma.PrintedPhotoFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>[]
          }
          create: {
            args: Prisma.PrintedPhotoCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>
          }
          createMany: {
            args: Prisma.PrintedPhotoCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.PrintedPhotoDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>
          }
          update: {
            args: Prisma.PrintedPhotoUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>
          }
          deleteMany: {
            args: Prisma.PrintedPhotoDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.PrintedPhotoUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.PrintedPhotoUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrintedPhotoPayload>
          }
          aggregate: {
            args: Prisma.PrintedPhotoAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregatePrintedPhoto>
          }
          groupBy: {
            args: Prisma.PrintedPhotoGroupByArgs<ExtArgs>,
            result: $Utils.Optional<PrintedPhotoGroupByOutputType>[]
          }
          count: {
            args: Prisma.PrintedPhotoCountArgs<ExtArgs>,
            result: $Utils.Optional<PrintedPhotoCountAggregateOutputType> | number
          }
        }
      }
      CashRegister: {
        payload: Prisma.$CashRegisterPayload<ExtArgs>
        fields: Prisma.CashRegisterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CashRegisterFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CashRegisterFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>
          }
          findFirst: {
            args: Prisma.CashRegisterFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CashRegisterFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>
          }
          findMany: {
            args: Prisma.CashRegisterFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>[]
          }
          create: {
            args: Prisma.CashRegisterCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>
          }
          createMany: {
            args: Prisma.CashRegisterCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.CashRegisterDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>
          }
          update: {
            args: Prisma.CashRegisterUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>
          }
          deleteMany: {
            args: Prisma.CashRegisterDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.CashRegisterUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.CashRegisterUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$CashRegisterPayload>
          }
          aggregate: {
            args: Prisma.CashRegisterAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateCashRegister>
          }
          groupBy: {
            args: Prisma.CashRegisterGroupByArgs<ExtArgs>,
            result: $Utils.Optional<CashRegisterGroupByOutputType>[]
          }
          count: {
            args: Prisma.CashRegisterCountArgs<ExtArgs>,
            result: $Utils.Optional<CashRegisterCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<'define', Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    printedPhotos: number
    cashRegisters: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    printedPhotos?: boolean | UserCountOutputTypeCountPrintedPhotosArgs
    cashRegisters?: boolean | UserCountOutputTypeCountCashRegistersArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPrintedPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrintedPhotoWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCashRegistersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashRegisterWhereInput
  }


  /**
   * Count Type TableCountOutputType
   */

  export type TableCountOutputType = {
    photos: number
    printedPhotos: number
    cashRegisters: number
  }

  export type TableCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    photos?: boolean | TableCountOutputTypeCountPhotosArgs
    printedPhotos?: boolean | TableCountOutputTypeCountPrintedPhotosArgs
    cashRegisters?: boolean | TableCountOutputTypeCountCashRegistersArgs
  }

  // Custom InputTypes
  /**
   * TableCountOutputType without action
   */
  export type TableCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TableCountOutputType
     */
    select?: TableCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TableCountOutputType without action
   */
  export type TableCountOutputTypeCountPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhotoWhereInput
  }

  /**
   * TableCountOutputType without action
   */
  export type TableCountOutputTypeCountPrintedPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrintedPhotoWhereInput
  }

  /**
   * TableCountOutputType without action
   */
  export type TableCountOutputTypeCountCashRegistersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashRegisterWhereInput
  }


  /**
   * Count Type PhotoCountOutputType
   */

  export type PhotoCountOutputType = {
    printedPhotos: number
    cashRegisters: number
  }

  export type PhotoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    printedPhotos?: boolean | PhotoCountOutputTypeCountPrintedPhotosArgs
    cashRegisters?: boolean | PhotoCountOutputTypeCountCashRegistersArgs
  }

  // Custom InputTypes
  /**
   * PhotoCountOutputType without action
   */
  export type PhotoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhotoCountOutputType
     */
    select?: PhotoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PhotoCountOutputType without action
   */
  export type PhotoCountOutputTypeCountPrintedPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrintedPhotoWhereInput
  }

  /**
   * PhotoCountOutputType without action
   */
  export type PhotoCountOutputTypeCountCashRegistersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashRegisterWhereInput
  }


  /**
   * Count Type CashRegisterCountOutputType
   */

  export type CashRegisterCountOutputType = {
    soldPhotos: number
  }

  export type CashRegisterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    soldPhotos?: boolean | CashRegisterCountOutputTypeCountSoldPhotosArgs
  }

  // Custom InputTypes
  /**
   * CashRegisterCountOutputType without action
   */
  export type CashRegisterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegisterCountOutputType
     */
    select?: CashRegisterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CashRegisterCountOutputType without action
   */
  export type CashRegisterCountOutputTypeCountSoldPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhotoWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    username: string | null
    passwordHash: string | null
    role: $Enums.Role | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    username: string | null
    passwordHash: string | null
    role: $Enums.Role | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    username: number
    passwordHash: number
    role: number
    createdAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    username?: true
    passwordHash?: true
    role?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    username?: true
    passwordHash?: true
    role?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    username?: true
    passwordHash?: true
    role?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string
    username: string
    passwordHash: string
    role: $Enums.Role
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    username?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
    printedPhotos?: boolean | User$printedPhotosArgs<ExtArgs>
    cashRegisters?: boolean | User$cashRegistersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>


  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    username?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
  }

  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    printedPhotos?: boolean | User$printedPhotosArgs<ExtArgs>
    cashRegisters?: boolean | User$cashRegistersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      printedPhotos: Prisma.$PrintedPhotoPayload<ExtArgs>[]
      cashRegisters: Prisma.$CashRegisterPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      username: string
      passwordHash: string
      role: $Enums.Role
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends UserFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends UserFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends UserFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
    **/
    create<T extends UserCreateArgs<ExtArgs>>(
      args: SelectSubset<T, UserCreateArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
    **/
    createMany<T extends UserCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
    **/
    delete<T extends UserDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, UserDeleteArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends UserUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, UserUpdateArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends UserDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends UserUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
    **/
    upsert<T extends UserUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, UserUpsertArgs<ExtArgs>>
    ): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    printedPhotos<T extends User$printedPhotosArgs<ExtArgs> = {}>(args?: Subset<T, User$printedPhotosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findMany'> | Null>;

    cashRegisters<T extends User$cashRegistersArgs<ExtArgs> = {}>(args?: Subset<T, User$cashRegistersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findMany'> | Null>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly name: FieldRef<"User", 'String'>
    readonly username: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User.printedPhotos
   */
  export type User$printedPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    where?: PrintedPhotoWhereInput
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    cursor?: PrintedPhotoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PrintedPhotoScalarFieldEnum | PrintedPhotoScalarFieldEnum[]
  }

  /**
   * User.cashRegisters
   */
  export type User$cashRegistersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    where?: CashRegisterWhereInput
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    cursor?: CashRegisterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CashRegisterScalarFieldEnum | CashRegisterScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Table
   */

  export type AggregateTable = {
    _count: TableCountAggregateOutputType | null
    _avg: TableAvgAggregateOutputType | null
    _sum: TableSumAggregateOutputType | null
    _min: TableMinAggregateOutputType | null
    _max: TableMaxAggregateOutputType | null
  }

  export type TableAvgAggregateOutputType = {
    id: number | null
  }

  export type TableSumAggregateOutputType = {
    id: number | null
  }

  export type TableMinAggregateOutputType = {
    id: number | null
    code: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TableMaxAggregateOutputType = {
    id: number | null
    code: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TableCountAggregateOutputType = {
    id: number
    code: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TableAvgAggregateInputType = {
    id?: true
  }

  export type TableSumAggregateInputType = {
    id?: true
  }

  export type TableMinAggregateInputType = {
    id?: true
    code?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TableMaxAggregateInputType = {
    id?: true
    code?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TableCountAggregateInputType = {
    id?: true
    code?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TableAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Table to aggregate.
     */
    where?: TableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tables to fetch.
     */
    orderBy?: TableOrderByWithRelationInput | TableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tables.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tables
    **/
    _count?: true | TableCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TableAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TableSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TableMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TableMaxAggregateInputType
  }

  export type GetTableAggregateType<T extends TableAggregateArgs> = {
        [P in keyof T & keyof AggregateTable]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTable[P]>
      : GetScalarType<T[P], AggregateTable[P]>
  }




  export type TableGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TableWhereInput
    orderBy?: TableOrderByWithAggregationInput | TableOrderByWithAggregationInput[]
    by: TableScalarFieldEnum[] | TableScalarFieldEnum
    having?: TableScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TableCountAggregateInputType | true
    _avg?: TableAvgAggregateInputType
    _sum?: TableSumAggregateInputType
    _min?: TableMinAggregateInputType
    _max?: TableMaxAggregateInputType
  }

  export type TableGroupByOutputType = {
    id: number
    code: string
    description: string | null
    createdAt: Date
    updatedAt: Date
    _count: TableCountAggregateOutputType | null
    _avg: TableAvgAggregateOutputType | null
    _sum: TableSumAggregateOutputType | null
    _min: TableMinAggregateOutputType | null
    _max: TableMaxAggregateOutputType | null
  }

  type GetTableGroupByPayload<T extends TableGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TableGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TableGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TableGroupByOutputType[P]>
            : GetScalarType<T[P], TableGroupByOutputType[P]>
        }
      >
    >


  export type TableSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    photos?: boolean | Table$photosArgs<ExtArgs>
    printedPhotos?: boolean | Table$printedPhotosArgs<ExtArgs>
    cashRegisters?: boolean | Table$cashRegistersArgs<ExtArgs>
    _count?: boolean | TableCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["table"]>


  export type TableSelectScalar = {
    id?: boolean
    code?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TableInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    photos?: boolean | Table$photosArgs<ExtArgs>
    printedPhotos?: boolean | Table$printedPhotosArgs<ExtArgs>
    cashRegisters?: boolean | Table$cashRegistersArgs<ExtArgs>
    _count?: boolean | TableCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $TablePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Table"
    objects: {
      photos: Prisma.$PhotoPayload<ExtArgs>[]
      printedPhotos: Prisma.$PrintedPhotoPayload<ExtArgs>[]
      cashRegisters: Prisma.$CashRegisterPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      description: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["table"]>
    composites: {}
  }

  type TableGetPayload<S extends boolean | null | undefined | TableDefaultArgs> = $Result.GetResult<Prisma.$TablePayload, S>

  type TableCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TableFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TableCountAggregateInputType | true
    }

  export interface TableDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Table'], meta: { name: 'Table' } }
    /**
     * Find zero or one Table that matches the filter.
     * @param {TableFindUniqueArgs} args - Arguments to find a Table
     * @example
     * // Get one Table
     * const table = await prisma.table.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends TableFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, TableFindUniqueArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one Table that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TableFindUniqueOrThrowArgs} args - Arguments to find a Table
     * @example
     * // Get one Table
     * const table = await prisma.table.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends TableFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, TableFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first Table that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableFindFirstArgs} args - Arguments to find a Table
     * @example
     * // Get one Table
     * const table = await prisma.table.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends TableFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, TableFindFirstArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first Table that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableFindFirstOrThrowArgs} args - Arguments to find a Table
     * @example
     * // Get one Table
     * const table = await prisma.table.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends TableFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, TableFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more Tables that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tables
     * const tables = await prisma.table.findMany()
     * 
     * // Get first 10 Tables
     * const tables = await prisma.table.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tableWithIdOnly = await prisma.table.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends TableFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, TableFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a Table.
     * @param {TableCreateArgs} args - Arguments to create a Table.
     * @example
     * // Create one Table
     * const Table = await prisma.table.create({
     *   data: {
     *     // ... data to create a Table
     *   }
     * })
     * 
    **/
    create<T extends TableCreateArgs<ExtArgs>>(
      args: SelectSubset<T, TableCreateArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many Tables.
     * @param {TableCreateManyArgs} args - Arguments to create many Tables.
     * @example
     * // Create many Tables
     * const table = await prisma.table.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
    **/
    createMany<T extends TableCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, TableCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Table.
     * @param {TableDeleteArgs} args - Arguments to delete one Table.
     * @example
     * // Delete one Table
     * const Table = await prisma.table.delete({
     *   where: {
     *     // ... filter to delete one Table
     *   }
     * })
     * 
    **/
    delete<T extends TableDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, TableDeleteArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one Table.
     * @param {TableUpdateArgs} args - Arguments to update one Table.
     * @example
     * // Update one Table
     * const table = await prisma.table.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends TableUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, TableUpdateArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more Tables.
     * @param {TableDeleteManyArgs} args - Arguments to filter Tables to delete.
     * @example
     * // Delete a few Tables
     * const { count } = await prisma.table.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends TableDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, TableDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tables.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tables
     * const table = await prisma.table.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends TableUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, TableUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Table.
     * @param {TableUpsertArgs} args - Arguments to update or create a Table.
     * @example
     * // Update or create a Table
     * const table = await prisma.table.upsert({
     *   create: {
     *     // ... data to create a Table
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Table we want to update
     *   }
     * })
    **/
    upsert<T extends TableUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, TableUpsertArgs<ExtArgs>>
    ): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of Tables.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableCountArgs} args - Arguments to filter Tables to count.
     * @example
     * // Count the number of Tables
     * const count = await prisma.table.count({
     *   where: {
     *     // ... the filter for the Tables we want to count
     *   }
     * })
    **/
    count<T extends TableCountArgs>(
      args?: Subset<T, TableCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TableCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Table.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TableAggregateArgs>(args: Subset<T, TableAggregateArgs>): Prisma.PrismaPromise<GetTableAggregateType<T>>

    /**
     * Group by Table.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TableGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TableGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TableGroupByArgs['orderBy'] }
        : { orderBy?: TableGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TableGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTableGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Table model
   */
  readonly fields: TableFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Table.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TableClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    photos<T extends Table$photosArgs<ExtArgs> = {}>(args?: Subset<T, Table$photosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findMany'> | Null>;

    printedPhotos<T extends Table$printedPhotosArgs<ExtArgs> = {}>(args?: Subset<T, Table$printedPhotosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findMany'> | Null>;

    cashRegisters<T extends Table$cashRegistersArgs<ExtArgs> = {}>(args?: Subset<T, Table$cashRegistersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findMany'> | Null>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the Table model
   */ 
  interface TableFieldRefs {
    readonly id: FieldRef<"Table", 'Int'>
    readonly code: FieldRef<"Table", 'String'>
    readonly description: FieldRef<"Table", 'String'>
    readonly createdAt: FieldRef<"Table", 'DateTime'>
    readonly updatedAt: FieldRef<"Table", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Table findUnique
   */
  export type TableFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * Filter, which Table to fetch.
     */
    where: TableWhereUniqueInput
  }

  /**
   * Table findUniqueOrThrow
   */
  export type TableFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * Filter, which Table to fetch.
     */
    where: TableWhereUniqueInput
  }

  /**
   * Table findFirst
   */
  export type TableFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * Filter, which Table to fetch.
     */
    where?: TableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tables to fetch.
     */
    orderBy?: TableOrderByWithRelationInput | TableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tables.
     */
    cursor?: TableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tables.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tables.
     */
    distinct?: TableScalarFieldEnum | TableScalarFieldEnum[]
  }

  /**
   * Table findFirstOrThrow
   */
  export type TableFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * Filter, which Table to fetch.
     */
    where?: TableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tables to fetch.
     */
    orderBy?: TableOrderByWithRelationInput | TableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tables.
     */
    cursor?: TableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tables.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tables.
     */
    distinct?: TableScalarFieldEnum | TableScalarFieldEnum[]
  }

  /**
   * Table findMany
   */
  export type TableFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * Filter, which Tables to fetch.
     */
    where?: TableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tables to fetch.
     */
    orderBy?: TableOrderByWithRelationInput | TableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tables.
     */
    cursor?: TableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tables.
     */
    skip?: number
    distinct?: TableScalarFieldEnum | TableScalarFieldEnum[]
  }

  /**
   * Table create
   */
  export type TableCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * The data needed to create a Table.
     */
    data: XOR<TableCreateInput, TableUncheckedCreateInput>
  }

  /**
   * Table createMany
   */
  export type TableCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tables.
     */
    data: TableCreateManyInput | TableCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Table update
   */
  export type TableUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * The data needed to update a Table.
     */
    data: XOR<TableUpdateInput, TableUncheckedUpdateInput>
    /**
     * Choose, which Table to update.
     */
    where: TableWhereUniqueInput
  }

  /**
   * Table updateMany
   */
  export type TableUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tables.
     */
    data: XOR<TableUpdateManyMutationInput, TableUncheckedUpdateManyInput>
    /**
     * Filter which Tables to update
     */
    where?: TableWhereInput
  }

  /**
   * Table upsert
   */
  export type TableUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * The filter to search for the Table to update in case it exists.
     */
    where: TableWhereUniqueInput
    /**
     * In case the Table found by the `where` argument doesn't exist, create a new Table with this data.
     */
    create: XOR<TableCreateInput, TableUncheckedCreateInput>
    /**
     * In case the Table was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TableUpdateInput, TableUncheckedUpdateInput>
  }

  /**
   * Table delete
   */
  export type TableDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
    /**
     * Filter which Table to delete.
     */
    where: TableWhereUniqueInput
  }

  /**
   * Table deleteMany
   */
  export type TableDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tables to delete
     */
    where?: TableWhereInput
  }

  /**
   * Table.photos
   */
  export type Table$photosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    where?: PhotoWhereInput
    orderBy?: PhotoOrderByWithRelationInput | PhotoOrderByWithRelationInput[]
    cursor?: PhotoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PhotoScalarFieldEnum | PhotoScalarFieldEnum[]
  }

  /**
   * Table.printedPhotos
   */
  export type Table$printedPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    where?: PrintedPhotoWhereInput
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    cursor?: PrintedPhotoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PrintedPhotoScalarFieldEnum | PrintedPhotoScalarFieldEnum[]
  }

  /**
   * Table.cashRegisters
   */
  export type Table$cashRegistersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    where?: CashRegisterWhereInput
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    cursor?: CashRegisterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CashRegisterScalarFieldEnum | CashRegisterScalarFieldEnum[]
  }

  /**
   * Table without action
   */
  export type TableDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Table
     */
    select?: TableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TableInclude<ExtArgs> | null
  }


  /**
   * Model Photo
   */

  export type AggregatePhoto = {
    _count: PhotoCountAggregateOutputType | null
    _avg: PhotoAvgAggregateOutputType | null
    _sum: PhotoSumAggregateOutputType | null
    _min: PhotoMinAggregateOutputType | null
    _max: PhotoMaxAggregateOutputType | null
  }

  export type PhotoAvgAggregateOutputType = {
    id: number | null
    tableId: number | null
    fileSize: number | null
    width: number | null
    height: number | null
  }

  export type PhotoSumAggregateOutputType = {
    id: number | null
    tableId: number | null
    fileSize: number | null
    width: number | null
    height: number | null
  }

  export type PhotoMinAggregateOutputType = {
    id: number | null
    tableId: number | null
    fileName: string | null
    filePath: string | null
    fileSize: number | null
    mimeType: string | null
    width: number | null
    height: number | null
    createdAt: Date | null
    isSold: boolean | null
  }

  export type PhotoMaxAggregateOutputType = {
    id: number | null
    tableId: number | null
    fileName: string | null
    filePath: string | null
    fileSize: number | null
    mimeType: string | null
    width: number | null
    height: number | null
    createdAt: Date | null
    isSold: boolean | null
  }

  export type PhotoCountAggregateOutputType = {
    id: number
    tableId: number
    fileName: number
    filePath: number
    fileSize: number
    mimeType: number
    width: number
    height: number
    createdAt: number
    isSold: number
    _all: number
  }


  export type PhotoAvgAggregateInputType = {
    id?: true
    tableId?: true
    fileSize?: true
    width?: true
    height?: true
  }

  export type PhotoSumAggregateInputType = {
    id?: true
    tableId?: true
    fileSize?: true
    width?: true
    height?: true
  }

  export type PhotoMinAggregateInputType = {
    id?: true
    tableId?: true
    fileName?: true
    filePath?: true
    fileSize?: true
    mimeType?: true
    width?: true
    height?: true
    createdAt?: true
    isSold?: true
  }

  export type PhotoMaxAggregateInputType = {
    id?: true
    tableId?: true
    fileName?: true
    filePath?: true
    fileSize?: true
    mimeType?: true
    width?: true
    height?: true
    createdAt?: true
    isSold?: true
  }

  export type PhotoCountAggregateInputType = {
    id?: true
    tableId?: true
    fileName?: true
    filePath?: true
    fileSize?: true
    mimeType?: true
    width?: true
    height?: true
    createdAt?: true
    isSold?: true
    _all?: true
  }

  export type PhotoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Photo to aggregate.
     */
    where?: PhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Photos to fetch.
     */
    orderBy?: PhotoOrderByWithRelationInput | PhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Photos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Photos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Photos
    **/
    _count?: true | PhotoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PhotoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PhotoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PhotoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PhotoMaxAggregateInputType
  }

  export type GetPhotoAggregateType<T extends PhotoAggregateArgs> = {
        [P in keyof T & keyof AggregatePhoto]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePhoto[P]>
      : GetScalarType<T[P], AggregatePhoto[P]>
  }




  export type PhotoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhotoWhereInput
    orderBy?: PhotoOrderByWithAggregationInput | PhotoOrderByWithAggregationInput[]
    by: PhotoScalarFieldEnum[] | PhotoScalarFieldEnum
    having?: PhotoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PhotoCountAggregateInputType | true
    _avg?: PhotoAvgAggregateInputType
    _sum?: PhotoSumAggregateInputType
    _min?: PhotoMinAggregateInputType
    _max?: PhotoMaxAggregateInputType
  }

  export type PhotoGroupByOutputType = {
    id: number
    tableId: number
    fileName: string
    filePath: string
    fileSize: number | null
    mimeType: string | null
    width: number | null
    height: number | null
    createdAt: Date
    isSold: boolean
    _count: PhotoCountAggregateOutputType | null
    _avg: PhotoAvgAggregateOutputType | null
    _sum: PhotoSumAggregateOutputType | null
    _min: PhotoMinAggregateOutputType | null
    _max: PhotoMaxAggregateOutputType | null
  }

  type GetPhotoGroupByPayload<T extends PhotoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PhotoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PhotoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PhotoGroupByOutputType[P]>
            : GetScalarType<T[P], PhotoGroupByOutputType[P]>
        }
      >
    >


  export type PhotoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tableId?: boolean
    fileName?: boolean
    filePath?: boolean
    fileSize?: boolean
    mimeType?: boolean
    width?: boolean
    height?: boolean
    createdAt?: boolean
    isSold?: boolean
    table?: boolean | TableDefaultArgs<ExtArgs>
    printedPhotos?: boolean | Photo$printedPhotosArgs<ExtArgs>
    cashRegisters?: boolean | Photo$cashRegistersArgs<ExtArgs>
    _count?: boolean | PhotoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["photo"]>


  export type PhotoSelectScalar = {
    id?: boolean
    tableId?: boolean
    fileName?: boolean
    filePath?: boolean
    fileSize?: boolean
    mimeType?: boolean
    width?: boolean
    height?: boolean
    createdAt?: boolean
    isSold?: boolean
  }

  export type PhotoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    table?: boolean | TableDefaultArgs<ExtArgs>
    printedPhotos?: boolean | Photo$printedPhotosArgs<ExtArgs>
    cashRegisters?: boolean | Photo$cashRegistersArgs<ExtArgs>
    _count?: boolean | PhotoCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $PhotoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Photo"
    objects: {
      table: Prisma.$TablePayload<ExtArgs>
      printedPhotos: Prisma.$PrintedPhotoPayload<ExtArgs>[]
      cashRegisters: Prisma.$CashRegisterPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      tableId: number
      fileName: string
      filePath: string
      fileSize: number | null
      mimeType: string | null
      width: number | null
      height: number | null
      createdAt: Date
      isSold: boolean
    }, ExtArgs["result"]["photo"]>
    composites: {}
  }

  type PhotoGetPayload<S extends boolean | null | undefined | PhotoDefaultArgs> = $Result.GetResult<Prisma.$PhotoPayload, S>

  type PhotoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PhotoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PhotoCountAggregateInputType | true
    }

  export interface PhotoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Photo'], meta: { name: 'Photo' } }
    /**
     * Find zero or one Photo that matches the filter.
     * @param {PhotoFindUniqueArgs} args - Arguments to find a Photo
     * @example
     * // Get one Photo
     * const photo = await prisma.photo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends PhotoFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, PhotoFindUniqueArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one Photo that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PhotoFindUniqueOrThrowArgs} args - Arguments to find a Photo
     * @example
     * // Get one Photo
     * const photo = await prisma.photo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends PhotoFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, PhotoFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first Photo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoFindFirstArgs} args - Arguments to find a Photo
     * @example
     * // Get one Photo
     * const photo = await prisma.photo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends PhotoFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, PhotoFindFirstArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first Photo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoFindFirstOrThrowArgs} args - Arguments to find a Photo
     * @example
     * // Get one Photo
     * const photo = await prisma.photo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends PhotoFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, PhotoFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more Photos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Photos
     * const photos = await prisma.photo.findMany()
     * 
     * // Get first 10 Photos
     * const photos = await prisma.photo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const photoWithIdOnly = await prisma.photo.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends PhotoFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PhotoFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a Photo.
     * @param {PhotoCreateArgs} args - Arguments to create a Photo.
     * @example
     * // Create one Photo
     * const Photo = await prisma.photo.create({
     *   data: {
     *     // ... data to create a Photo
     *   }
     * })
     * 
    **/
    create<T extends PhotoCreateArgs<ExtArgs>>(
      args: SelectSubset<T, PhotoCreateArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many Photos.
     * @param {PhotoCreateManyArgs} args - Arguments to create many Photos.
     * @example
     * // Create many Photos
     * const photo = await prisma.photo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
    **/
    createMany<T extends PhotoCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PhotoCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Photo.
     * @param {PhotoDeleteArgs} args - Arguments to delete one Photo.
     * @example
     * // Delete one Photo
     * const Photo = await prisma.photo.delete({
     *   where: {
     *     // ... filter to delete one Photo
     *   }
     * })
     * 
    **/
    delete<T extends PhotoDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, PhotoDeleteArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one Photo.
     * @param {PhotoUpdateArgs} args - Arguments to update one Photo.
     * @example
     * // Update one Photo
     * const photo = await prisma.photo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends PhotoUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, PhotoUpdateArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more Photos.
     * @param {PhotoDeleteManyArgs} args - Arguments to filter Photos to delete.
     * @example
     * // Delete a few Photos
     * const { count } = await prisma.photo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends PhotoDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PhotoDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Photos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Photos
     * const photo = await prisma.photo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends PhotoUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, PhotoUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Photo.
     * @param {PhotoUpsertArgs} args - Arguments to update or create a Photo.
     * @example
     * // Update or create a Photo
     * const photo = await prisma.photo.upsert({
     *   create: {
     *     // ... data to create a Photo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Photo we want to update
     *   }
     * })
    **/
    upsert<T extends PhotoUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, PhotoUpsertArgs<ExtArgs>>
    ): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of Photos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoCountArgs} args - Arguments to filter Photos to count.
     * @example
     * // Count the number of Photos
     * const count = await prisma.photo.count({
     *   where: {
     *     // ... the filter for the Photos we want to count
     *   }
     * })
    **/
    count<T extends PhotoCountArgs>(
      args?: Subset<T, PhotoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PhotoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Photo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PhotoAggregateArgs>(args: Subset<T, PhotoAggregateArgs>): Prisma.PrismaPromise<GetPhotoAggregateType<T>>

    /**
     * Group by Photo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhotoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PhotoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PhotoGroupByArgs['orderBy'] }
        : { orderBy?: PhotoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PhotoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPhotoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Photo model
   */
  readonly fields: PhotoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Photo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PhotoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    table<T extends TableDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TableDefaultArgs<ExtArgs>>): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    printedPhotos<T extends Photo$printedPhotosArgs<ExtArgs> = {}>(args?: Subset<T, Photo$printedPhotosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findMany'> | Null>;

    cashRegisters<T extends Photo$cashRegistersArgs<ExtArgs> = {}>(args?: Subset<T, Photo$cashRegistersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findMany'> | Null>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the Photo model
   */ 
  interface PhotoFieldRefs {
    readonly id: FieldRef<"Photo", 'Int'>
    readonly tableId: FieldRef<"Photo", 'Int'>
    readonly fileName: FieldRef<"Photo", 'String'>
    readonly filePath: FieldRef<"Photo", 'String'>
    readonly fileSize: FieldRef<"Photo", 'Int'>
    readonly mimeType: FieldRef<"Photo", 'String'>
    readonly width: FieldRef<"Photo", 'Int'>
    readonly height: FieldRef<"Photo", 'Int'>
    readonly createdAt: FieldRef<"Photo", 'DateTime'>
    readonly isSold: FieldRef<"Photo", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Photo findUnique
   */
  export type PhotoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * Filter, which Photo to fetch.
     */
    where: PhotoWhereUniqueInput
  }

  /**
   * Photo findUniqueOrThrow
   */
  export type PhotoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * Filter, which Photo to fetch.
     */
    where: PhotoWhereUniqueInput
  }

  /**
   * Photo findFirst
   */
  export type PhotoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * Filter, which Photo to fetch.
     */
    where?: PhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Photos to fetch.
     */
    orderBy?: PhotoOrderByWithRelationInput | PhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Photos.
     */
    cursor?: PhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Photos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Photos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Photos.
     */
    distinct?: PhotoScalarFieldEnum | PhotoScalarFieldEnum[]
  }

  /**
   * Photo findFirstOrThrow
   */
  export type PhotoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * Filter, which Photo to fetch.
     */
    where?: PhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Photos to fetch.
     */
    orderBy?: PhotoOrderByWithRelationInput | PhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Photos.
     */
    cursor?: PhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Photos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Photos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Photos.
     */
    distinct?: PhotoScalarFieldEnum | PhotoScalarFieldEnum[]
  }

  /**
   * Photo findMany
   */
  export type PhotoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * Filter, which Photos to fetch.
     */
    where?: PhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Photos to fetch.
     */
    orderBy?: PhotoOrderByWithRelationInput | PhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Photos.
     */
    cursor?: PhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Photos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Photos.
     */
    skip?: number
    distinct?: PhotoScalarFieldEnum | PhotoScalarFieldEnum[]
  }

  /**
   * Photo create
   */
  export type PhotoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * The data needed to create a Photo.
     */
    data: XOR<PhotoCreateInput, PhotoUncheckedCreateInput>
  }

  /**
   * Photo createMany
   */
  export type PhotoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Photos.
     */
    data: PhotoCreateManyInput | PhotoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Photo update
   */
  export type PhotoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * The data needed to update a Photo.
     */
    data: XOR<PhotoUpdateInput, PhotoUncheckedUpdateInput>
    /**
     * Choose, which Photo to update.
     */
    where: PhotoWhereUniqueInput
  }

  /**
   * Photo updateMany
   */
  export type PhotoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Photos.
     */
    data: XOR<PhotoUpdateManyMutationInput, PhotoUncheckedUpdateManyInput>
    /**
     * Filter which Photos to update
     */
    where?: PhotoWhereInput
  }

  /**
   * Photo upsert
   */
  export type PhotoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * The filter to search for the Photo to update in case it exists.
     */
    where: PhotoWhereUniqueInput
    /**
     * In case the Photo found by the `where` argument doesn't exist, create a new Photo with this data.
     */
    create: XOR<PhotoCreateInput, PhotoUncheckedCreateInput>
    /**
     * In case the Photo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PhotoUpdateInput, PhotoUncheckedUpdateInput>
  }

  /**
   * Photo delete
   */
  export type PhotoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    /**
     * Filter which Photo to delete.
     */
    where: PhotoWhereUniqueInput
  }

  /**
   * Photo deleteMany
   */
  export type PhotoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Photos to delete
     */
    where?: PhotoWhereInput
  }

  /**
   * Photo.printedPhotos
   */
  export type Photo$printedPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    where?: PrintedPhotoWhereInput
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    cursor?: PrintedPhotoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PrintedPhotoScalarFieldEnum | PrintedPhotoScalarFieldEnum[]
  }

  /**
   * Photo.cashRegisters
   */
  export type Photo$cashRegistersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    where?: CashRegisterWhereInput
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    cursor?: CashRegisterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CashRegisterScalarFieldEnum | CashRegisterScalarFieldEnum[]
  }

  /**
   * Photo without action
   */
  export type PhotoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
  }


  /**
   * Model PrintedPhoto
   */

  export type AggregatePrintedPhoto = {
    _count: PrintedPhotoCountAggregateOutputType | null
    _avg: PrintedPhotoAvgAggregateOutputType | null
    _sum: PrintedPhotoSumAggregateOutputType | null
    _min: PrintedPhotoMinAggregateOutputType | null
    _max: PrintedPhotoMaxAggregateOutputType | null
  }

  export type PrintedPhotoAvgAggregateOutputType = {
    id: number | null
    photoId: number | null
    tableId: number | null
    printedBy: number | null
    quantity: number | null
  }

  export type PrintedPhotoSumAggregateOutputType = {
    id: number | null
    photoId: number | null
    tableId: number | null
    printedBy: number | null
    quantity: number | null
  }

  export type PrintedPhotoMinAggregateOutputType = {
    id: number | null
    photoId: number | null
    tableId: number | null
    printedAt: Date | null
    printedBy: number | null
    quantity: number | null
    notes: string | null
    isSold: boolean | null
  }

  export type PrintedPhotoMaxAggregateOutputType = {
    id: number | null
    photoId: number | null
    tableId: number | null
    printedAt: Date | null
    printedBy: number | null
    quantity: number | null
    notes: string | null
    isSold: boolean | null
  }

  export type PrintedPhotoCountAggregateOutputType = {
    id: number
    photoId: number
    tableId: number
    printedAt: number
    printedBy: number
    quantity: number
    notes: number
    isSold: number
    _all: number
  }


  export type PrintedPhotoAvgAggregateInputType = {
    id?: true
    photoId?: true
    tableId?: true
    printedBy?: true
    quantity?: true
  }

  export type PrintedPhotoSumAggregateInputType = {
    id?: true
    photoId?: true
    tableId?: true
    printedBy?: true
    quantity?: true
  }

  export type PrintedPhotoMinAggregateInputType = {
    id?: true
    photoId?: true
    tableId?: true
    printedAt?: true
    printedBy?: true
    quantity?: true
    notes?: true
    isSold?: true
  }

  export type PrintedPhotoMaxAggregateInputType = {
    id?: true
    photoId?: true
    tableId?: true
    printedAt?: true
    printedBy?: true
    quantity?: true
    notes?: true
    isSold?: true
  }

  export type PrintedPhotoCountAggregateInputType = {
    id?: true
    photoId?: true
    tableId?: true
    printedAt?: true
    printedBy?: true
    quantity?: true
    notes?: true
    isSold?: true
    _all?: true
  }

  export type PrintedPhotoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PrintedPhoto to aggregate.
     */
    where?: PrintedPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrintedPhotos to fetch.
     */
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PrintedPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrintedPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrintedPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PrintedPhotos
    **/
    _count?: true | PrintedPhotoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PrintedPhotoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PrintedPhotoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PrintedPhotoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PrintedPhotoMaxAggregateInputType
  }

  export type GetPrintedPhotoAggregateType<T extends PrintedPhotoAggregateArgs> = {
        [P in keyof T & keyof AggregatePrintedPhoto]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePrintedPhoto[P]>
      : GetScalarType<T[P], AggregatePrintedPhoto[P]>
  }




  export type PrintedPhotoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrintedPhotoWhereInput
    orderBy?: PrintedPhotoOrderByWithAggregationInput | PrintedPhotoOrderByWithAggregationInput[]
    by: PrintedPhotoScalarFieldEnum[] | PrintedPhotoScalarFieldEnum
    having?: PrintedPhotoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PrintedPhotoCountAggregateInputType | true
    _avg?: PrintedPhotoAvgAggregateInputType
    _sum?: PrintedPhotoSumAggregateInputType
    _min?: PrintedPhotoMinAggregateInputType
    _max?: PrintedPhotoMaxAggregateInputType
  }

  export type PrintedPhotoGroupByOutputType = {
    id: number
    photoId: number
    tableId: number
    printedAt: Date
    printedBy: number | null
    quantity: number
    notes: string | null
    isSold: boolean
    _count: PrintedPhotoCountAggregateOutputType | null
    _avg: PrintedPhotoAvgAggregateOutputType | null
    _sum: PrintedPhotoSumAggregateOutputType | null
    _min: PrintedPhotoMinAggregateOutputType | null
    _max: PrintedPhotoMaxAggregateOutputType | null
  }

  type GetPrintedPhotoGroupByPayload<T extends PrintedPhotoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PrintedPhotoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PrintedPhotoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PrintedPhotoGroupByOutputType[P]>
            : GetScalarType<T[P], PrintedPhotoGroupByOutputType[P]>
        }
      >
    >


  export type PrintedPhotoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    photoId?: boolean
    tableId?: boolean
    printedAt?: boolean
    printedBy?: boolean
    quantity?: boolean
    notes?: boolean
    isSold?: boolean
    photo?: boolean | PhotoDefaultArgs<ExtArgs>
    table?: boolean | TableDefaultArgs<ExtArgs>
    printer?: boolean | PrintedPhoto$printerArgs<ExtArgs>
  }, ExtArgs["result"]["printedPhoto"]>


  export type PrintedPhotoSelectScalar = {
    id?: boolean
    photoId?: boolean
    tableId?: boolean
    printedAt?: boolean
    printedBy?: boolean
    quantity?: boolean
    notes?: boolean
    isSold?: boolean
  }

  export type PrintedPhotoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    photo?: boolean | PhotoDefaultArgs<ExtArgs>
    table?: boolean | TableDefaultArgs<ExtArgs>
    printer?: boolean | PrintedPhoto$printerArgs<ExtArgs>
  }

  export type $PrintedPhotoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PrintedPhoto"
    objects: {
      photo: Prisma.$PhotoPayload<ExtArgs>
      table: Prisma.$TablePayload<ExtArgs>
      printer: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      photoId: number
      tableId: number
      printedAt: Date
      printedBy: number | null
      quantity: number
      notes: string | null
      isSold: boolean
    }, ExtArgs["result"]["printedPhoto"]>
    composites: {}
  }

  type PrintedPhotoGetPayload<S extends boolean | null | undefined | PrintedPhotoDefaultArgs> = $Result.GetResult<Prisma.$PrintedPhotoPayload, S>

  type PrintedPhotoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PrintedPhotoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PrintedPhotoCountAggregateInputType | true
    }

  export interface PrintedPhotoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PrintedPhoto'], meta: { name: 'PrintedPhoto' } }
    /**
     * Find zero or one PrintedPhoto that matches the filter.
     * @param {PrintedPhotoFindUniqueArgs} args - Arguments to find a PrintedPhoto
     * @example
     * // Get one PrintedPhoto
     * const printedPhoto = await prisma.printedPhoto.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends PrintedPhotoFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, PrintedPhotoFindUniqueArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one PrintedPhoto that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PrintedPhotoFindUniqueOrThrowArgs} args - Arguments to find a PrintedPhoto
     * @example
     * // Get one PrintedPhoto
     * const printedPhoto = await prisma.printedPhoto.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends PrintedPhotoFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, PrintedPhotoFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first PrintedPhoto that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoFindFirstArgs} args - Arguments to find a PrintedPhoto
     * @example
     * // Get one PrintedPhoto
     * const printedPhoto = await prisma.printedPhoto.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends PrintedPhotoFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, PrintedPhotoFindFirstArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first PrintedPhoto that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoFindFirstOrThrowArgs} args - Arguments to find a PrintedPhoto
     * @example
     * // Get one PrintedPhoto
     * const printedPhoto = await prisma.printedPhoto.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends PrintedPhotoFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, PrintedPhotoFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more PrintedPhotos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PrintedPhotos
     * const printedPhotos = await prisma.printedPhoto.findMany()
     * 
     * // Get first 10 PrintedPhotos
     * const printedPhotos = await prisma.printedPhoto.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const printedPhotoWithIdOnly = await prisma.printedPhoto.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends PrintedPhotoFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PrintedPhotoFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a PrintedPhoto.
     * @param {PrintedPhotoCreateArgs} args - Arguments to create a PrintedPhoto.
     * @example
     * // Create one PrintedPhoto
     * const PrintedPhoto = await prisma.printedPhoto.create({
     *   data: {
     *     // ... data to create a PrintedPhoto
     *   }
     * })
     * 
    **/
    create<T extends PrintedPhotoCreateArgs<ExtArgs>>(
      args: SelectSubset<T, PrintedPhotoCreateArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many PrintedPhotos.
     * @param {PrintedPhotoCreateManyArgs} args - Arguments to create many PrintedPhotos.
     * @example
     * // Create many PrintedPhotos
     * const printedPhoto = await prisma.printedPhoto.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
    **/
    createMany<T extends PrintedPhotoCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PrintedPhotoCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PrintedPhoto.
     * @param {PrintedPhotoDeleteArgs} args - Arguments to delete one PrintedPhoto.
     * @example
     * // Delete one PrintedPhoto
     * const PrintedPhoto = await prisma.printedPhoto.delete({
     *   where: {
     *     // ... filter to delete one PrintedPhoto
     *   }
     * })
     * 
    **/
    delete<T extends PrintedPhotoDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, PrintedPhotoDeleteArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one PrintedPhoto.
     * @param {PrintedPhotoUpdateArgs} args - Arguments to update one PrintedPhoto.
     * @example
     * // Update one PrintedPhoto
     * const printedPhoto = await prisma.printedPhoto.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends PrintedPhotoUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, PrintedPhotoUpdateArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more PrintedPhotos.
     * @param {PrintedPhotoDeleteManyArgs} args - Arguments to filter PrintedPhotos to delete.
     * @example
     * // Delete a few PrintedPhotos
     * const { count } = await prisma.printedPhoto.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends PrintedPhotoDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PrintedPhotoDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PrintedPhotos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PrintedPhotos
     * const printedPhoto = await prisma.printedPhoto.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends PrintedPhotoUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, PrintedPhotoUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PrintedPhoto.
     * @param {PrintedPhotoUpsertArgs} args - Arguments to update or create a PrintedPhoto.
     * @example
     * // Update or create a PrintedPhoto
     * const printedPhoto = await prisma.printedPhoto.upsert({
     *   create: {
     *     // ... data to create a PrintedPhoto
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PrintedPhoto we want to update
     *   }
     * })
    **/
    upsert<T extends PrintedPhotoUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, PrintedPhotoUpsertArgs<ExtArgs>>
    ): Prisma__PrintedPhotoClient<$Result.GetResult<Prisma.$PrintedPhotoPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of PrintedPhotos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoCountArgs} args - Arguments to filter PrintedPhotos to count.
     * @example
     * // Count the number of PrintedPhotos
     * const count = await prisma.printedPhoto.count({
     *   where: {
     *     // ... the filter for the PrintedPhotos we want to count
     *   }
     * })
    **/
    count<T extends PrintedPhotoCountArgs>(
      args?: Subset<T, PrintedPhotoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PrintedPhotoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PrintedPhoto.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PrintedPhotoAggregateArgs>(args: Subset<T, PrintedPhotoAggregateArgs>): Prisma.PrismaPromise<GetPrintedPhotoAggregateType<T>>

    /**
     * Group by PrintedPhoto.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrintedPhotoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PrintedPhotoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PrintedPhotoGroupByArgs['orderBy'] }
        : { orderBy?: PrintedPhotoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PrintedPhotoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPrintedPhotoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PrintedPhoto model
   */
  readonly fields: PrintedPhotoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PrintedPhoto.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PrintedPhotoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    photo<T extends PhotoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PhotoDefaultArgs<ExtArgs>>): Prisma__PhotoClient<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    table<T extends TableDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TableDefaultArgs<ExtArgs>>): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    printer<T extends PrintedPhoto$printerArgs<ExtArgs> = {}>(args?: Subset<T, PrintedPhoto$printerArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findUniqueOrThrow'> | null, null, ExtArgs>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the PrintedPhoto model
   */ 
  interface PrintedPhotoFieldRefs {
    readonly id: FieldRef<"PrintedPhoto", 'Int'>
    readonly photoId: FieldRef<"PrintedPhoto", 'Int'>
    readonly tableId: FieldRef<"PrintedPhoto", 'Int'>
    readonly printedAt: FieldRef<"PrintedPhoto", 'DateTime'>
    readonly printedBy: FieldRef<"PrintedPhoto", 'Int'>
    readonly quantity: FieldRef<"PrintedPhoto", 'Int'>
    readonly notes: FieldRef<"PrintedPhoto", 'String'>
    readonly isSold: FieldRef<"PrintedPhoto", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * PrintedPhoto findUnique
   */
  export type PrintedPhotoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * Filter, which PrintedPhoto to fetch.
     */
    where: PrintedPhotoWhereUniqueInput
  }

  /**
   * PrintedPhoto findUniqueOrThrow
   */
  export type PrintedPhotoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * Filter, which PrintedPhoto to fetch.
     */
    where: PrintedPhotoWhereUniqueInput
  }

  /**
   * PrintedPhoto findFirst
   */
  export type PrintedPhotoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * Filter, which PrintedPhoto to fetch.
     */
    where?: PrintedPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrintedPhotos to fetch.
     */
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PrintedPhotos.
     */
    cursor?: PrintedPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrintedPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrintedPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PrintedPhotos.
     */
    distinct?: PrintedPhotoScalarFieldEnum | PrintedPhotoScalarFieldEnum[]
  }

  /**
   * PrintedPhoto findFirstOrThrow
   */
  export type PrintedPhotoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * Filter, which PrintedPhoto to fetch.
     */
    where?: PrintedPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrintedPhotos to fetch.
     */
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PrintedPhotos.
     */
    cursor?: PrintedPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrintedPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrintedPhotos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PrintedPhotos.
     */
    distinct?: PrintedPhotoScalarFieldEnum | PrintedPhotoScalarFieldEnum[]
  }

  /**
   * PrintedPhoto findMany
   */
  export type PrintedPhotoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * Filter, which PrintedPhotos to fetch.
     */
    where?: PrintedPhotoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrintedPhotos to fetch.
     */
    orderBy?: PrintedPhotoOrderByWithRelationInput | PrintedPhotoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PrintedPhotos.
     */
    cursor?: PrintedPhotoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrintedPhotos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrintedPhotos.
     */
    skip?: number
    distinct?: PrintedPhotoScalarFieldEnum | PrintedPhotoScalarFieldEnum[]
  }

  /**
   * PrintedPhoto create
   */
  export type PrintedPhotoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * The data needed to create a PrintedPhoto.
     */
    data: XOR<PrintedPhotoCreateInput, PrintedPhotoUncheckedCreateInput>
  }

  /**
   * PrintedPhoto createMany
   */
  export type PrintedPhotoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PrintedPhotos.
     */
    data: PrintedPhotoCreateManyInput | PrintedPhotoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PrintedPhoto update
   */
  export type PrintedPhotoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * The data needed to update a PrintedPhoto.
     */
    data: XOR<PrintedPhotoUpdateInput, PrintedPhotoUncheckedUpdateInput>
    /**
     * Choose, which PrintedPhoto to update.
     */
    where: PrintedPhotoWhereUniqueInput
  }

  /**
   * PrintedPhoto updateMany
   */
  export type PrintedPhotoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PrintedPhotos.
     */
    data: XOR<PrintedPhotoUpdateManyMutationInput, PrintedPhotoUncheckedUpdateManyInput>
    /**
     * Filter which PrintedPhotos to update
     */
    where?: PrintedPhotoWhereInput
  }

  /**
   * PrintedPhoto upsert
   */
  export type PrintedPhotoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * The filter to search for the PrintedPhoto to update in case it exists.
     */
    where: PrintedPhotoWhereUniqueInput
    /**
     * In case the PrintedPhoto found by the `where` argument doesn't exist, create a new PrintedPhoto with this data.
     */
    create: XOR<PrintedPhotoCreateInput, PrintedPhotoUncheckedCreateInput>
    /**
     * In case the PrintedPhoto was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PrintedPhotoUpdateInput, PrintedPhotoUncheckedUpdateInput>
  }

  /**
   * PrintedPhoto delete
   */
  export type PrintedPhotoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
    /**
     * Filter which PrintedPhoto to delete.
     */
    where: PrintedPhotoWhereUniqueInput
  }

  /**
   * PrintedPhoto deleteMany
   */
  export type PrintedPhotoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PrintedPhotos to delete
     */
    where?: PrintedPhotoWhereInput
  }

  /**
   * PrintedPhoto.printer
   */
  export type PrintedPhoto$printerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * PrintedPhoto without action
   */
  export type PrintedPhotoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrintedPhoto
     */
    select?: PrintedPhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrintedPhotoInclude<ExtArgs> | null
  }


  /**
   * Model CashRegister
   */

  export type AggregateCashRegister = {
    _count: CashRegisterCountAggregateOutputType | null
    _avg: CashRegisterAvgAggregateOutputType | null
    _sum: CashRegisterSumAggregateOutputType | null
    _min: CashRegisterMinAggregateOutputType | null
    _max: CashRegisterMaxAggregateOutputType | null
  }

  export type CashRegisterAvgAggregateOutputType = {
    id: number | null
    soldBy: number | null
    tableId: number | null
    price: Decimal | null
  }

  export type CashRegisterSumAggregateOutputType = {
    id: number | null
    soldBy: number | null
    tableId: number | null
    price: Decimal | null
  }

  export type CashRegisterMinAggregateOutputType = {
    id: number | null
    registerDate: Date | null
    soldBy: number | null
    tableId: number | null
    price: Decimal | null
    paymentType: $Enums.PaymentType | null
    notes: string | null
    isDayClosed: boolean | null
  }

  export type CashRegisterMaxAggregateOutputType = {
    id: number | null
    registerDate: Date | null
    soldBy: number | null
    tableId: number | null
    price: Decimal | null
    paymentType: $Enums.PaymentType | null
    notes: string | null
    isDayClosed: boolean | null
  }

  export type CashRegisterCountAggregateOutputType = {
    id: number
    registerDate: number
    soldBy: number
    tableId: number
    price: number
    paymentType: number
    notes: number
    isDayClosed: number
    _all: number
  }


  export type CashRegisterAvgAggregateInputType = {
    id?: true
    soldBy?: true
    tableId?: true
    price?: true
  }

  export type CashRegisterSumAggregateInputType = {
    id?: true
    soldBy?: true
    tableId?: true
    price?: true
  }

  export type CashRegisterMinAggregateInputType = {
    id?: true
    registerDate?: true
    soldBy?: true
    tableId?: true
    price?: true
    paymentType?: true
    notes?: true
    isDayClosed?: true
  }

  export type CashRegisterMaxAggregateInputType = {
    id?: true
    registerDate?: true
    soldBy?: true
    tableId?: true
    price?: true
    paymentType?: true
    notes?: true
    isDayClosed?: true
  }

  export type CashRegisterCountAggregateInputType = {
    id?: true
    registerDate?: true
    soldBy?: true
    tableId?: true
    price?: true
    paymentType?: true
    notes?: true
    isDayClosed?: true
    _all?: true
  }

  export type CashRegisterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashRegister to aggregate.
     */
    where?: CashRegisterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRegisters to fetch.
     */
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CashRegisterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRegisters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRegisters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CashRegisters
    **/
    _count?: true | CashRegisterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CashRegisterAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CashRegisterSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CashRegisterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CashRegisterMaxAggregateInputType
  }

  export type GetCashRegisterAggregateType<T extends CashRegisterAggregateArgs> = {
        [P in keyof T & keyof AggregateCashRegister]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCashRegister[P]>
      : GetScalarType<T[P], AggregateCashRegister[P]>
  }




  export type CashRegisterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CashRegisterWhereInput
    orderBy?: CashRegisterOrderByWithAggregationInput | CashRegisterOrderByWithAggregationInput[]
    by: CashRegisterScalarFieldEnum[] | CashRegisterScalarFieldEnum
    having?: CashRegisterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CashRegisterCountAggregateInputType | true
    _avg?: CashRegisterAvgAggregateInputType
    _sum?: CashRegisterSumAggregateInputType
    _min?: CashRegisterMinAggregateInputType
    _max?: CashRegisterMaxAggregateInputType
  }

  export type CashRegisterGroupByOutputType = {
    id: number
    registerDate: Date
    soldBy: number
    tableId: number
    price: Decimal
    paymentType: $Enums.PaymentType
    notes: string | null
    isDayClosed: boolean
    _count: CashRegisterCountAggregateOutputType | null
    _avg: CashRegisterAvgAggregateOutputType | null
    _sum: CashRegisterSumAggregateOutputType | null
    _min: CashRegisterMinAggregateOutputType | null
    _max: CashRegisterMaxAggregateOutputType | null
  }

  type GetCashRegisterGroupByPayload<T extends CashRegisterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CashRegisterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CashRegisterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CashRegisterGroupByOutputType[P]>
            : GetScalarType<T[P], CashRegisterGroupByOutputType[P]>
        }
      >
    >


  export type CashRegisterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    registerDate?: boolean
    soldBy?: boolean
    tableId?: boolean
    price?: boolean
    paymentType?: boolean
    notes?: boolean
    isDayClosed?: boolean
    soldPhotos?: boolean | CashRegister$soldPhotosArgs<ExtArgs>
    soldByUser?: boolean | UserDefaultArgs<ExtArgs>
    table?: boolean | TableDefaultArgs<ExtArgs>
    _count?: boolean | CashRegisterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cashRegister"]>


  export type CashRegisterSelectScalar = {
    id?: boolean
    registerDate?: boolean
    soldBy?: boolean
    tableId?: boolean
    price?: boolean
    paymentType?: boolean
    notes?: boolean
    isDayClosed?: boolean
  }

  export type CashRegisterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    soldPhotos?: boolean | CashRegister$soldPhotosArgs<ExtArgs>
    soldByUser?: boolean | UserDefaultArgs<ExtArgs>
    table?: boolean | TableDefaultArgs<ExtArgs>
    _count?: boolean | CashRegisterCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $CashRegisterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CashRegister"
    objects: {
      soldPhotos: Prisma.$PhotoPayload<ExtArgs>[]
      soldByUser: Prisma.$UserPayload<ExtArgs>
      table: Prisma.$TablePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      registerDate: Date
      soldBy: number
      tableId: number
      price: Prisma.Decimal
      paymentType: $Enums.PaymentType
      notes: string | null
      isDayClosed: boolean
    }, ExtArgs["result"]["cashRegister"]>
    composites: {}
  }

  type CashRegisterGetPayload<S extends boolean | null | undefined | CashRegisterDefaultArgs> = $Result.GetResult<Prisma.$CashRegisterPayload, S>

  type CashRegisterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CashRegisterFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CashRegisterCountAggregateInputType | true
    }

  export interface CashRegisterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CashRegister'], meta: { name: 'CashRegister' } }
    /**
     * Find zero or one CashRegister that matches the filter.
     * @param {CashRegisterFindUniqueArgs} args - Arguments to find a CashRegister
     * @example
     * // Get one CashRegister
     * const cashRegister = await prisma.cashRegister.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends CashRegisterFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, CashRegisterFindUniqueArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one CashRegister that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CashRegisterFindUniqueOrThrowArgs} args - Arguments to find a CashRegister
     * @example
     * // Get one CashRegister
     * const cashRegister = await prisma.cashRegister.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends CashRegisterFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, CashRegisterFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first CashRegister that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterFindFirstArgs} args - Arguments to find a CashRegister
     * @example
     * // Get one CashRegister
     * const cashRegister = await prisma.cashRegister.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends CashRegisterFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, CashRegisterFindFirstArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first CashRegister that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterFindFirstOrThrowArgs} args - Arguments to find a CashRegister
     * @example
     * // Get one CashRegister
     * const cashRegister = await prisma.cashRegister.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends CashRegisterFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, CashRegisterFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more CashRegisters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CashRegisters
     * const cashRegisters = await prisma.cashRegister.findMany()
     * 
     * // Get first 10 CashRegisters
     * const cashRegisters = await prisma.cashRegister.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cashRegisterWithIdOnly = await prisma.cashRegister.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends CashRegisterFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, CashRegisterFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a CashRegister.
     * @param {CashRegisterCreateArgs} args - Arguments to create a CashRegister.
     * @example
     * // Create one CashRegister
     * const CashRegister = await prisma.cashRegister.create({
     *   data: {
     *     // ... data to create a CashRegister
     *   }
     * })
     * 
    **/
    create<T extends CashRegisterCreateArgs<ExtArgs>>(
      args: SelectSubset<T, CashRegisterCreateArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many CashRegisters.
     * @param {CashRegisterCreateManyArgs} args - Arguments to create many CashRegisters.
     * @example
     * // Create many CashRegisters
     * const cashRegister = await prisma.cashRegister.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
    **/
    createMany<T extends CashRegisterCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, CashRegisterCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a CashRegister.
     * @param {CashRegisterDeleteArgs} args - Arguments to delete one CashRegister.
     * @example
     * // Delete one CashRegister
     * const CashRegister = await prisma.cashRegister.delete({
     *   where: {
     *     // ... filter to delete one CashRegister
     *   }
     * })
     * 
    **/
    delete<T extends CashRegisterDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, CashRegisterDeleteArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one CashRegister.
     * @param {CashRegisterUpdateArgs} args - Arguments to update one CashRegister.
     * @example
     * // Update one CashRegister
     * const cashRegister = await prisma.cashRegister.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends CashRegisterUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, CashRegisterUpdateArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more CashRegisters.
     * @param {CashRegisterDeleteManyArgs} args - Arguments to filter CashRegisters to delete.
     * @example
     * // Delete a few CashRegisters
     * const { count } = await prisma.cashRegister.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends CashRegisterDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, CashRegisterDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CashRegisters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CashRegisters
     * const cashRegister = await prisma.cashRegister.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends CashRegisterUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, CashRegisterUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CashRegister.
     * @param {CashRegisterUpsertArgs} args - Arguments to update or create a CashRegister.
     * @example
     * // Update or create a CashRegister
     * const cashRegister = await prisma.cashRegister.upsert({
     *   create: {
     *     // ... data to create a CashRegister
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CashRegister we want to update
     *   }
     * })
    **/
    upsert<T extends CashRegisterUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, CashRegisterUpsertArgs<ExtArgs>>
    ): Prisma__CashRegisterClient<$Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of CashRegisters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterCountArgs} args - Arguments to filter CashRegisters to count.
     * @example
     * // Count the number of CashRegisters
     * const count = await prisma.cashRegister.count({
     *   where: {
     *     // ... the filter for the CashRegisters we want to count
     *   }
     * })
    **/
    count<T extends CashRegisterCountArgs>(
      args?: Subset<T, CashRegisterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CashRegisterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CashRegister.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CashRegisterAggregateArgs>(args: Subset<T, CashRegisterAggregateArgs>): Prisma.PrismaPromise<GetCashRegisterAggregateType<T>>

    /**
     * Group by CashRegister.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CashRegisterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CashRegisterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CashRegisterGroupByArgs['orderBy'] }
        : { orderBy?: CashRegisterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CashRegisterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashRegisterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CashRegister model
   */
  readonly fields: CashRegisterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CashRegister.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CashRegisterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    soldPhotos<T extends CashRegister$soldPhotosArgs<ExtArgs> = {}>(args?: Subset<T, CashRegister$soldPhotosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, 'findMany'> | Null>;

    soldByUser<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    table<T extends TableDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TableDefaultArgs<ExtArgs>>): Prisma__TableClient<$Result.GetResult<Prisma.$TablePayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the CashRegister model
   */ 
  interface CashRegisterFieldRefs {
    readonly id: FieldRef<"CashRegister", 'Int'>
    readonly registerDate: FieldRef<"CashRegister", 'DateTime'>
    readonly soldBy: FieldRef<"CashRegister", 'Int'>
    readonly tableId: FieldRef<"CashRegister", 'Int'>
    readonly price: FieldRef<"CashRegister", 'Decimal'>
    readonly paymentType: FieldRef<"CashRegister", 'PaymentType'>
    readonly notes: FieldRef<"CashRegister", 'String'>
    readonly isDayClosed: FieldRef<"CashRegister", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * CashRegister findUnique
   */
  export type CashRegisterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * Filter, which CashRegister to fetch.
     */
    where: CashRegisterWhereUniqueInput
  }

  /**
   * CashRegister findUniqueOrThrow
   */
  export type CashRegisterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * Filter, which CashRegister to fetch.
     */
    where: CashRegisterWhereUniqueInput
  }

  /**
   * CashRegister findFirst
   */
  export type CashRegisterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * Filter, which CashRegister to fetch.
     */
    where?: CashRegisterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRegisters to fetch.
     */
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashRegisters.
     */
    cursor?: CashRegisterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRegisters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRegisters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashRegisters.
     */
    distinct?: CashRegisterScalarFieldEnum | CashRegisterScalarFieldEnum[]
  }

  /**
   * CashRegister findFirstOrThrow
   */
  export type CashRegisterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * Filter, which CashRegister to fetch.
     */
    where?: CashRegisterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRegisters to fetch.
     */
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CashRegisters.
     */
    cursor?: CashRegisterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRegisters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRegisters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CashRegisters.
     */
    distinct?: CashRegisterScalarFieldEnum | CashRegisterScalarFieldEnum[]
  }

  /**
   * CashRegister findMany
   */
  export type CashRegisterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * Filter, which CashRegisters to fetch.
     */
    where?: CashRegisterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CashRegisters to fetch.
     */
    orderBy?: CashRegisterOrderByWithRelationInput | CashRegisterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CashRegisters.
     */
    cursor?: CashRegisterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CashRegisters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CashRegisters.
     */
    skip?: number
    distinct?: CashRegisterScalarFieldEnum | CashRegisterScalarFieldEnum[]
  }

  /**
   * CashRegister create
   */
  export type CashRegisterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * The data needed to create a CashRegister.
     */
    data: XOR<CashRegisterCreateInput, CashRegisterUncheckedCreateInput>
  }

  /**
   * CashRegister createMany
   */
  export type CashRegisterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CashRegisters.
     */
    data: CashRegisterCreateManyInput | CashRegisterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CashRegister update
   */
  export type CashRegisterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * The data needed to update a CashRegister.
     */
    data: XOR<CashRegisterUpdateInput, CashRegisterUncheckedUpdateInput>
    /**
     * Choose, which CashRegister to update.
     */
    where: CashRegisterWhereUniqueInput
  }

  /**
   * CashRegister updateMany
   */
  export type CashRegisterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CashRegisters.
     */
    data: XOR<CashRegisterUpdateManyMutationInput, CashRegisterUncheckedUpdateManyInput>
    /**
     * Filter which CashRegisters to update
     */
    where?: CashRegisterWhereInput
  }

  /**
   * CashRegister upsert
   */
  export type CashRegisterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * The filter to search for the CashRegister to update in case it exists.
     */
    where: CashRegisterWhereUniqueInput
    /**
     * In case the CashRegister found by the `where` argument doesn't exist, create a new CashRegister with this data.
     */
    create: XOR<CashRegisterCreateInput, CashRegisterUncheckedCreateInput>
    /**
     * In case the CashRegister was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CashRegisterUpdateInput, CashRegisterUncheckedUpdateInput>
  }

  /**
   * CashRegister delete
   */
  export type CashRegisterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
    /**
     * Filter which CashRegister to delete.
     */
    where: CashRegisterWhereUniqueInput
  }

  /**
   * CashRegister deleteMany
   */
  export type CashRegisterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CashRegisters to delete
     */
    where?: CashRegisterWhereInput
  }

  /**
   * CashRegister.soldPhotos
   */
  export type CashRegister$soldPhotosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: PhotoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhotoInclude<ExtArgs> | null
    where?: PhotoWhereInput
    orderBy?: PhotoOrderByWithRelationInput | PhotoOrderByWithRelationInput[]
    cursor?: PhotoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PhotoScalarFieldEnum | PhotoScalarFieldEnum[]
  }

  /**
   * CashRegister without action
   */
  export type CashRegisterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CashRegister
     */
    select?: CashRegisterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CashRegisterInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    username: 'username',
    passwordHash: 'passwordHash',
    role: 'role',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const TableScalarFieldEnum: {
    id: 'id',
    code: 'code',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TableScalarFieldEnum = (typeof TableScalarFieldEnum)[keyof typeof TableScalarFieldEnum]


  export const PhotoScalarFieldEnum: {
    id: 'id',
    tableId: 'tableId',
    fileName: 'fileName',
    filePath: 'filePath',
    fileSize: 'fileSize',
    mimeType: 'mimeType',
    width: 'width',
    height: 'height',
    createdAt: 'createdAt',
    isSold: 'isSold'
  };

  export type PhotoScalarFieldEnum = (typeof PhotoScalarFieldEnum)[keyof typeof PhotoScalarFieldEnum]


  export const PrintedPhotoScalarFieldEnum: {
    id: 'id',
    photoId: 'photoId',
    tableId: 'tableId',
    printedAt: 'printedAt',
    printedBy: 'printedBy',
    quantity: 'quantity',
    notes: 'notes',
    isSold: 'isSold'
  };

  export type PrintedPhotoScalarFieldEnum = (typeof PrintedPhotoScalarFieldEnum)[keyof typeof PrintedPhotoScalarFieldEnum]


  export const CashRegisterScalarFieldEnum: {
    id: 'id',
    registerDate: 'registerDate',
    soldBy: 'soldBy',
    tableId: 'tableId',
    price: 'price',
    paymentType: 'paymentType',
    notes: 'notes',
    isDayClosed: 'isDayClosed'
  };

  export type CashRegisterScalarFieldEnum = (typeof CashRegisterScalarFieldEnum)[keyof typeof CashRegisterScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'PaymentType'
   */
  export type EnumPaymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentType'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    name?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    printedPhotos?: PrintedPhotoListRelationFilter
    cashRegisters?: CashRegisterListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    printedPhotos?: PrintedPhotoOrderByRelationAggregateInput
    cashRegisters?: CashRegisterOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    printedPhotos?: PrintedPhotoListRelationFilter
    cashRegisters?: CashRegisterListRelationFilter
  }, "id" | "username">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    name?: StringWithAggregatesFilter<"User"> | string
    username?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type TableWhereInput = {
    AND?: TableWhereInput | TableWhereInput[]
    OR?: TableWhereInput[]
    NOT?: TableWhereInput | TableWhereInput[]
    id?: IntFilter<"Table"> | number
    code?: StringFilter<"Table"> | string
    description?: StringNullableFilter<"Table"> | string | null
    createdAt?: DateTimeFilter<"Table"> | Date | string
    updatedAt?: DateTimeFilter<"Table"> | Date | string
    photos?: PhotoListRelationFilter
    printedPhotos?: PrintedPhotoListRelationFilter
    cashRegisters?: CashRegisterListRelationFilter
  }

  export type TableOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    photos?: PhotoOrderByRelationAggregateInput
    printedPhotos?: PrintedPhotoOrderByRelationAggregateInput
    cashRegisters?: CashRegisterOrderByRelationAggregateInput
  }

  export type TableWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: TableWhereInput | TableWhereInput[]
    OR?: TableWhereInput[]
    NOT?: TableWhereInput | TableWhereInput[]
    description?: StringNullableFilter<"Table"> | string | null
    createdAt?: DateTimeFilter<"Table"> | Date | string
    updatedAt?: DateTimeFilter<"Table"> | Date | string
    photos?: PhotoListRelationFilter
    printedPhotos?: PrintedPhotoListRelationFilter
    cashRegisters?: CashRegisterListRelationFilter
  }, "id" | "code">

  export type TableOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TableCountOrderByAggregateInput
    _avg?: TableAvgOrderByAggregateInput
    _max?: TableMaxOrderByAggregateInput
    _min?: TableMinOrderByAggregateInput
    _sum?: TableSumOrderByAggregateInput
  }

  export type TableScalarWhereWithAggregatesInput = {
    AND?: TableScalarWhereWithAggregatesInput | TableScalarWhereWithAggregatesInput[]
    OR?: TableScalarWhereWithAggregatesInput[]
    NOT?: TableScalarWhereWithAggregatesInput | TableScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Table"> | number
    code?: StringWithAggregatesFilter<"Table"> | string
    description?: StringNullableWithAggregatesFilter<"Table"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Table"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Table"> | Date | string
  }

  export type PhotoWhereInput = {
    AND?: PhotoWhereInput | PhotoWhereInput[]
    OR?: PhotoWhereInput[]
    NOT?: PhotoWhereInput | PhotoWhereInput[]
    id?: IntFilter<"Photo"> | number
    tableId?: IntFilter<"Photo"> | number
    fileName?: StringFilter<"Photo"> | string
    filePath?: StringFilter<"Photo"> | string
    fileSize?: IntNullableFilter<"Photo"> | number | null
    mimeType?: StringNullableFilter<"Photo"> | string | null
    width?: IntNullableFilter<"Photo"> | number | null
    height?: IntNullableFilter<"Photo"> | number | null
    createdAt?: DateTimeFilter<"Photo"> | Date | string
    isSold?: BoolFilter<"Photo"> | boolean
    table?: XOR<TableRelationFilter, TableWhereInput>
    printedPhotos?: PrintedPhotoListRelationFilter
    cashRegisters?: CashRegisterListRelationFilter
  }

  export type PhotoOrderByWithRelationInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    fileSize?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    width?: SortOrderInput | SortOrder
    height?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    isSold?: SortOrder
    table?: TableOrderByWithRelationInput
    printedPhotos?: PrintedPhotoOrderByRelationAggregateInput
    cashRegisters?: CashRegisterOrderByRelationAggregateInput
  }

  export type PhotoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PhotoWhereInput | PhotoWhereInput[]
    OR?: PhotoWhereInput[]
    NOT?: PhotoWhereInput | PhotoWhereInput[]
    tableId?: IntFilter<"Photo"> | number
    fileName?: StringFilter<"Photo"> | string
    filePath?: StringFilter<"Photo"> | string
    fileSize?: IntNullableFilter<"Photo"> | number | null
    mimeType?: StringNullableFilter<"Photo"> | string | null
    width?: IntNullableFilter<"Photo"> | number | null
    height?: IntNullableFilter<"Photo"> | number | null
    createdAt?: DateTimeFilter<"Photo"> | Date | string
    isSold?: BoolFilter<"Photo"> | boolean
    table?: XOR<TableRelationFilter, TableWhereInput>
    printedPhotos?: PrintedPhotoListRelationFilter
    cashRegisters?: CashRegisterListRelationFilter
  }, "id">

  export type PhotoOrderByWithAggregationInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    fileSize?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    width?: SortOrderInput | SortOrder
    height?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    isSold?: SortOrder
    _count?: PhotoCountOrderByAggregateInput
    _avg?: PhotoAvgOrderByAggregateInput
    _max?: PhotoMaxOrderByAggregateInput
    _min?: PhotoMinOrderByAggregateInput
    _sum?: PhotoSumOrderByAggregateInput
  }

  export type PhotoScalarWhereWithAggregatesInput = {
    AND?: PhotoScalarWhereWithAggregatesInput | PhotoScalarWhereWithAggregatesInput[]
    OR?: PhotoScalarWhereWithAggregatesInput[]
    NOT?: PhotoScalarWhereWithAggregatesInput | PhotoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Photo"> | number
    tableId?: IntWithAggregatesFilter<"Photo"> | number
    fileName?: StringWithAggregatesFilter<"Photo"> | string
    filePath?: StringWithAggregatesFilter<"Photo"> | string
    fileSize?: IntNullableWithAggregatesFilter<"Photo"> | number | null
    mimeType?: StringNullableWithAggregatesFilter<"Photo"> | string | null
    width?: IntNullableWithAggregatesFilter<"Photo"> | number | null
    height?: IntNullableWithAggregatesFilter<"Photo"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"Photo"> | Date | string
    isSold?: BoolWithAggregatesFilter<"Photo"> | boolean
  }

  export type PrintedPhotoWhereInput = {
    AND?: PrintedPhotoWhereInput | PrintedPhotoWhereInput[]
    OR?: PrintedPhotoWhereInput[]
    NOT?: PrintedPhotoWhereInput | PrintedPhotoWhereInput[]
    id?: IntFilter<"PrintedPhoto"> | number
    photoId?: IntFilter<"PrintedPhoto"> | number
    tableId?: IntFilter<"PrintedPhoto"> | number
    printedAt?: DateTimeFilter<"PrintedPhoto"> | Date | string
    printedBy?: IntNullableFilter<"PrintedPhoto"> | number | null
    quantity?: IntFilter<"PrintedPhoto"> | number
    notes?: StringNullableFilter<"PrintedPhoto"> | string | null
    isSold?: BoolFilter<"PrintedPhoto"> | boolean
    photo?: XOR<PhotoRelationFilter, PhotoWhereInput>
    table?: XOR<TableRelationFilter, TableWhereInput>
    printer?: XOR<UserNullableRelationFilter, UserWhereInput> | null
  }

  export type PrintedPhotoOrderByWithRelationInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedAt?: SortOrder
    printedBy?: SortOrderInput | SortOrder
    quantity?: SortOrder
    notes?: SortOrderInput | SortOrder
    isSold?: SortOrder
    photo?: PhotoOrderByWithRelationInput
    table?: TableOrderByWithRelationInput
    printer?: UserOrderByWithRelationInput
  }

  export type PrintedPhotoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PrintedPhotoWhereInput | PrintedPhotoWhereInput[]
    OR?: PrintedPhotoWhereInput[]
    NOT?: PrintedPhotoWhereInput | PrintedPhotoWhereInput[]
    photoId?: IntFilter<"PrintedPhoto"> | number
    tableId?: IntFilter<"PrintedPhoto"> | number
    printedAt?: DateTimeFilter<"PrintedPhoto"> | Date | string
    printedBy?: IntNullableFilter<"PrintedPhoto"> | number | null
    quantity?: IntFilter<"PrintedPhoto"> | number
    notes?: StringNullableFilter<"PrintedPhoto"> | string | null
    isSold?: BoolFilter<"PrintedPhoto"> | boolean
    photo?: XOR<PhotoRelationFilter, PhotoWhereInput>
    table?: XOR<TableRelationFilter, TableWhereInput>
    printer?: XOR<UserNullableRelationFilter, UserWhereInput> | null
  }, "id">

  export type PrintedPhotoOrderByWithAggregationInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedAt?: SortOrder
    printedBy?: SortOrderInput | SortOrder
    quantity?: SortOrder
    notes?: SortOrderInput | SortOrder
    isSold?: SortOrder
    _count?: PrintedPhotoCountOrderByAggregateInput
    _avg?: PrintedPhotoAvgOrderByAggregateInput
    _max?: PrintedPhotoMaxOrderByAggregateInput
    _min?: PrintedPhotoMinOrderByAggregateInput
    _sum?: PrintedPhotoSumOrderByAggregateInput
  }

  export type PrintedPhotoScalarWhereWithAggregatesInput = {
    AND?: PrintedPhotoScalarWhereWithAggregatesInput | PrintedPhotoScalarWhereWithAggregatesInput[]
    OR?: PrintedPhotoScalarWhereWithAggregatesInput[]
    NOT?: PrintedPhotoScalarWhereWithAggregatesInput | PrintedPhotoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PrintedPhoto"> | number
    photoId?: IntWithAggregatesFilter<"PrintedPhoto"> | number
    tableId?: IntWithAggregatesFilter<"PrintedPhoto"> | number
    printedAt?: DateTimeWithAggregatesFilter<"PrintedPhoto"> | Date | string
    printedBy?: IntNullableWithAggregatesFilter<"PrintedPhoto"> | number | null
    quantity?: IntWithAggregatesFilter<"PrintedPhoto"> | number
    notes?: StringNullableWithAggregatesFilter<"PrintedPhoto"> | string | null
    isSold?: BoolWithAggregatesFilter<"PrintedPhoto"> | boolean
  }

  export type CashRegisterWhereInput = {
    AND?: CashRegisterWhereInput | CashRegisterWhereInput[]
    OR?: CashRegisterWhereInput[]
    NOT?: CashRegisterWhereInput | CashRegisterWhereInput[]
    id?: IntFilter<"CashRegister"> | number
    registerDate?: DateTimeFilter<"CashRegister"> | Date | string
    soldBy?: IntFilter<"CashRegister"> | number
    tableId?: IntFilter<"CashRegister"> | number
    price?: DecimalFilter<"CashRegister"> | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFilter<"CashRegister"> | $Enums.PaymentType
    notes?: StringNullableFilter<"CashRegister"> | string | null
    isDayClosed?: BoolFilter<"CashRegister"> | boolean
    soldPhotos?: PhotoListRelationFilter
    soldByUser?: XOR<UserRelationFilter, UserWhereInput>
    table?: XOR<TableRelationFilter, TableWhereInput>
  }

  export type CashRegisterOrderByWithRelationInput = {
    id?: SortOrder
    registerDate?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
    paymentType?: SortOrder
    notes?: SortOrderInput | SortOrder
    isDayClosed?: SortOrder
    soldPhotos?: PhotoOrderByRelationAggregateInput
    soldByUser?: UserOrderByWithRelationInput
    table?: TableOrderByWithRelationInput
  }

  export type CashRegisterWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CashRegisterWhereInput | CashRegisterWhereInput[]
    OR?: CashRegisterWhereInput[]
    NOT?: CashRegisterWhereInput | CashRegisterWhereInput[]
    registerDate?: DateTimeFilter<"CashRegister"> | Date | string
    soldBy?: IntFilter<"CashRegister"> | number
    tableId?: IntFilter<"CashRegister"> | number
    price?: DecimalFilter<"CashRegister"> | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFilter<"CashRegister"> | $Enums.PaymentType
    notes?: StringNullableFilter<"CashRegister"> | string | null
    isDayClosed?: BoolFilter<"CashRegister"> | boolean
    soldPhotos?: PhotoListRelationFilter
    soldByUser?: XOR<UserRelationFilter, UserWhereInput>
    table?: XOR<TableRelationFilter, TableWhereInput>
  }, "id">

  export type CashRegisterOrderByWithAggregationInput = {
    id?: SortOrder
    registerDate?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
    paymentType?: SortOrder
    notes?: SortOrderInput | SortOrder
    isDayClosed?: SortOrder
    _count?: CashRegisterCountOrderByAggregateInput
    _avg?: CashRegisterAvgOrderByAggregateInput
    _max?: CashRegisterMaxOrderByAggregateInput
    _min?: CashRegisterMinOrderByAggregateInput
    _sum?: CashRegisterSumOrderByAggregateInput
  }

  export type CashRegisterScalarWhereWithAggregatesInput = {
    AND?: CashRegisterScalarWhereWithAggregatesInput | CashRegisterScalarWhereWithAggregatesInput[]
    OR?: CashRegisterScalarWhereWithAggregatesInput[]
    NOT?: CashRegisterScalarWhereWithAggregatesInput | CashRegisterScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CashRegister"> | number
    registerDate?: DateTimeWithAggregatesFilter<"CashRegister"> | Date | string
    soldBy?: IntWithAggregatesFilter<"CashRegister"> | number
    tableId?: IntWithAggregatesFilter<"CashRegister"> | number
    price?: DecimalWithAggregatesFilter<"CashRegister"> | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeWithAggregatesFilter<"CashRegister"> | $Enums.PaymentType
    notes?: StringNullableWithAggregatesFilter<"CashRegister"> | string | null
    isDayClosed?: BoolWithAggregatesFilter<"CashRegister"> | boolean
  }

  export type UserCreateInput = {
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutPrinterInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutSoldByUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutPrinterInput
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutSoldByUserInput
  }

  export type UserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedPhotos?: PrintedPhotoUpdateManyWithoutPrinterNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutSoldByUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutPrinterNestedInput
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutSoldByUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TableCreateInput = {
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    photos?: PhotoCreateNestedManyWithoutTableInput
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutTableInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutTableInput
  }

  export type TableUncheckedCreateInput = {
    id?: number
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    photos?: PhotoUncheckedCreateNestedManyWithoutTableInput
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutTableInput
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutTableInput
  }

  export type TableUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    photos?: PhotoUpdateManyWithoutTableNestedInput
    printedPhotos?: PrintedPhotoUpdateManyWithoutTableNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutTableNestedInput
  }

  export type TableUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    photos?: PhotoUncheckedUpdateManyWithoutTableNestedInput
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutTableNestedInput
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutTableNestedInput
  }

  export type TableCreateManyInput = {
    id?: number
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TableUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TableUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PhotoCreateInput = {
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    table: TableCreateNestedOneWithoutPhotosInput
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutPhotoInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutSoldPhotosInput
  }

  export type PhotoUncheckedCreateInput = {
    id?: number
    tableId: number
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutPhotoInput
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutSoldPhotosInput
  }

  export type PhotoUpdateInput = {
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    table?: TableUpdateOneRequiredWithoutPhotosNestedInput
    printedPhotos?: PrintedPhotoUpdateManyWithoutPhotoNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutSoldPhotosNestedInput
  }

  export type PhotoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutPhotoNestedInput
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutSoldPhotosNestedInput
  }

  export type PhotoCreateManyInput = {
    id?: number
    tableId: number
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
  }

  export type PhotoUpdateManyMutationInput = {
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PhotoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoCreateInput = {
    printedAt?: Date | string
    quantity?: number
    notes?: string | null
    isSold?: boolean
    photo: PhotoCreateNestedOneWithoutPrintedPhotosInput
    table: TableCreateNestedOneWithoutPrintedPhotosInput
    printer?: UserCreateNestedOneWithoutPrintedPhotosInput
  }

  export type PrintedPhotoUncheckedCreateInput = {
    id?: number
    photoId: number
    tableId: number
    printedAt?: Date | string
    printedBy?: number | null
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type PrintedPhotoUpdateInput = {
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
    photo?: PhotoUpdateOneRequiredWithoutPrintedPhotosNestedInput
    table?: TableUpdateOneRequiredWithoutPrintedPhotosNestedInput
    printer?: UserUpdateOneWithoutPrintedPhotosNestedInput
  }

  export type PrintedPhotoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    photoId?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedBy?: NullableIntFieldUpdateOperationsInput | number | null
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoCreateManyInput = {
    id?: number
    photoId: number
    tableId: number
    printedAt?: Date | string
    printedBy?: number | null
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type PrintedPhotoUpdateManyMutationInput = {
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    photoId?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedBy?: NullableIntFieldUpdateOperationsInput | number | null
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CashRegisterCreateInput = {
    registerDate?: Date | string
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldPhotos?: PhotoCreateNestedManyWithoutCashRegistersInput
    soldByUser: UserCreateNestedOneWithoutCashRegistersInput
    table: TableCreateNestedOneWithoutCashRegistersInput
  }

  export type CashRegisterUncheckedCreateInput = {
    id?: number
    registerDate?: Date | string
    soldBy: number
    tableId: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldPhotos?: PhotoUncheckedCreateNestedManyWithoutCashRegistersInput
  }

  export type CashRegisterUpdateInput = {
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldPhotos?: PhotoUpdateManyWithoutCashRegistersNestedInput
    soldByUser?: UserUpdateOneRequiredWithoutCashRegistersNestedInput
    table?: TableUpdateOneRequiredWithoutCashRegistersNestedInput
  }

  export type CashRegisterUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    soldBy?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldPhotos?: PhotoUncheckedUpdateManyWithoutCashRegistersNestedInput
  }

  export type CashRegisterCreateManyInput = {
    id?: number
    registerDate?: Date | string
    soldBy: number
    tableId: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
  }

  export type CashRegisterUpdateManyMutationInput = {
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CashRegisterUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    soldBy?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PrintedPhotoListRelationFilter = {
    every?: PrintedPhotoWhereInput
    some?: PrintedPhotoWhereInput
    none?: PrintedPhotoWhereInput
  }

  export type CashRegisterListRelationFilter = {
    every?: CashRegisterWhereInput
    some?: CashRegisterWhereInput
    none?: CashRegisterWhereInput
  }

  export type PrintedPhotoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CashRegisterOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type PhotoListRelationFilter = {
    every?: PhotoWhereInput
    some?: PhotoWhereInput
    none?: PhotoWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PhotoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TableCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TableAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TableMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TableMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TableSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type TableRelationFilter = {
    is?: TableWhereInput
    isNot?: TableWhereInput
  }

  export type PhotoCountOrderByAggregateInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    fileSize?: SortOrder
    mimeType?: SortOrder
    width?: SortOrder
    height?: SortOrder
    createdAt?: SortOrder
    isSold?: SortOrder
  }

  export type PhotoAvgOrderByAggregateInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileSize?: SortOrder
    width?: SortOrder
    height?: SortOrder
  }

  export type PhotoMaxOrderByAggregateInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    fileSize?: SortOrder
    mimeType?: SortOrder
    width?: SortOrder
    height?: SortOrder
    createdAt?: SortOrder
    isSold?: SortOrder
  }

  export type PhotoMinOrderByAggregateInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileName?: SortOrder
    filePath?: SortOrder
    fileSize?: SortOrder
    mimeType?: SortOrder
    width?: SortOrder
    height?: SortOrder
    createdAt?: SortOrder
    isSold?: SortOrder
  }

  export type PhotoSumOrderByAggregateInput = {
    id?: SortOrder
    tableId?: SortOrder
    fileSize?: SortOrder
    width?: SortOrder
    height?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type PhotoRelationFilter = {
    is?: PhotoWhereInput
    isNot?: PhotoWhereInput
  }

  export type UserNullableRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type PrintedPhotoCountOrderByAggregateInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedAt?: SortOrder
    printedBy?: SortOrder
    quantity?: SortOrder
    notes?: SortOrder
    isSold?: SortOrder
  }

  export type PrintedPhotoAvgOrderByAggregateInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedBy?: SortOrder
    quantity?: SortOrder
  }

  export type PrintedPhotoMaxOrderByAggregateInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedAt?: SortOrder
    printedBy?: SortOrder
    quantity?: SortOrder
    notes?: SortOrder
    isSold?: SortOrder
  }

  export type PrintedPhotoMinOrderByAggregateInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedAt?: SortOrder
    printedBy?: SortOrder
    quantity?: SortOrder
    notes?: SortOrder
    isSold?: SortOrder
  }

  export type PrintedPhotoSumOrderByAggregateInput = {
    id?: SortOrder
    photoId?: SortOrder
    tableId?: SortOrder
    printedBy?: SortOrder
    quantity?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type EnumPaymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[]
    notIn?: $Enums.PaymentType[]
    not?: NestedEnumPaymentTypeFilter<$PrismaModel> | $Enums.PaymentType
  }

  export type UserRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type CashRegisterCountOrderByAggregateInput = {
    id?: SortOrder
    registerDate?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
    paymentType?: SortOrder
    notes?: SortOrder
    isDayClosed?: SortOrder
  }

  export type CashRegisterAvgOrderByAggregateInput = {
    id?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
  }

  export type CashRegisterMaxOrderByAggregateInput = {
    id?: SortOrder
    registerDate?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
    paymentType?: SortOrder
    notes?: SortOrder
    isDayClosed?: SortOrder
  }

  export type CashRegisterMinOrderByAggregateInput = {
    id?: SortOrder
    registerDate?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
    paymentType?: SortOrder
    notes?: SortOrder
    isDayClosed?: SortOrder
  }

  export type CashRegisterSumOrderByAggregateInput = {
    id?: SortOrder
    soldBy?: SortOrder
    tableId?: SortOrder
    price?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type EnumPaymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[]
    notIn?: $Enums.PaymentType[]
    not?: NestedEnumPaymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentTypeFilter<$PrismaModel>
  }

  export type PrintedPhotoCreateNestedManyWithoutPrinterInput = {
    create?: XOR<PrintedPhotoCreateWithoutPrinterInput, PrintedPhotoUncheckedCreateWithoutPrinterInput> | PrintedPhotoCreateWithoutPrinterInput[] | PrintedPhotoUncheckedCreateWithoutPrinterInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPrinterInput | PrintedPhotoCreateOrConnectWithoutPrinterInput[]
    createMany?: PrintedPhotoCreateManyPrinterInputEnvelope
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
  }

  export type CashRegisterCreateNestedManyWithoutSoldByUserInput = {
    create?: XOR<CashRegisterCreateWithoutSoldByUserInput, CashRegisterUncheckedCreateWithoutSoldByUserInput> | CashRegisterCreateWithoutSoldByUserInput[] | CashRegisterUncheckedCreateWithoutSoldByUserInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldByUserInput | CashRegisterCreateOrConnectWithoutSoldByUserInput[]
    createMany?: CashRegisterCreateManySoldByUserInputEnvelope
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
  }

  export type PrintedPhotoUncheckedCreateNestedManyWithoutPrinterInput = {
    create?: XOR<PrintedPhotoCreateWithoutPrinterInput, PrintedPhotoUncheckedCreateWithoutPrinterInput> | PrintedPhotoCreateWithoutPrinterInput[] | PrintedPhotoUncheckedCreateWithoutPrinterInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPrinterInput | PrintedPhotoCreateOrConnectWithoutPrinterInput[]
    createMany?: PrintedPhotoCreateManyPrinterInputEnvelope
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
  }

  export type CashRegisterUncheckedCreateNestedManyWithoutSoldByUserInput = {
    create?: XOR<CashRegisterCreateWithoutSoldByUserInput, CashRegisterUncheckedCreateWithoutSoldByUserInput> | CashRegisterCreateWithoutSoldByUserInput[] | CashRegisterUncheckedCreateWithoutSoldByUserInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldByUserInput | CashRegisterCreateOrConnectWithoutSoldByUserInput[]
    createMany?: CashRegisterCreateManySoldByUserInputEnvelope
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PrintedPhotoUpdateManyWithoutPrinterNestedInput = {
    create?: XOR<PrintedPhotoCreateWithoutPrinterInput, PrintedPhotoUncheckedCreateWithoutPrinterInput> | PrintedPhotoCreateWithoutPrinterInput[] | PrintedPhotoUncheckedCreateWithoutPrinterInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPrinterInput | PrintedPhotoCreateOrConnectWithoutPrinterInput[]
    upsert?: PrintedPhotoUpsertWithWhereUniqueWithoutPrinterInput | PrintedPhotoUpsertWithWhereUniqueWithoutPrinterInput[]
    createMany?: PrintedPhotoCreateManyPrinterInputEnvelope
    set?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    disconnect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    delete?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    update?: PrintedPhotoUpdateWithWhereUniqueWithoutPrinterInput | PrintedPhotoUpdateWithWhereUniqueWithoutPrinterInput[]
    updateMany?: PrintedPhotoUpdateManyWithWhereWithoutPrinterInput | PrintedPhotoUpdateManyWithWhereWithoutPrinterInput[]
    deleteMany?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
  }

  export type CashRegisterUpdateManyWithoutSoldByUserNestedInput = {
    create?: XOR<CashRegisterCreateWithoutSoldByUserInput, CashRegisterUncheckedCreateWithoutSoldByUserInput> | CashRegisterCreateWithoutSoldByUserInput[] | CashRegisterUncheckedCreateWithoutSoldByUserInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldByUserInput | CashRegisterCreateOrConnectWithoutSoldByUserInput[]
    upsert?: CashRegisterUpsertWithWhereUniqueWithoutSoldByUserInput | CashRegisterUpsertWithWhereUniqueWithoutSoldByUserInput[]
    createMany?: CashRegisterCreateManySoldByUserInputEnvelope
    set?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    disconnect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    delete?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    update?: CashRegisterUpdateWithWhereUniqueWithoutSoldByUserInput | CashRegisterUpdateWithWhereUniqueWithoutSoldByUserInput[]
    updateMany?: CashRegisterUpdateManyWithWhereWithoutSoldByUserInput | CashRegisterUpdateManyWithWhereWithoutSoldByUserInput[]
    deleteMany?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PrintedPhotoUncheckedUpdateManyWithoutPrinterNestedInput = {
    create?: XOR<PrintedPhotoCreateWithoutPrinterInput, PrintedPhotoUncheckedCreateWithoutPrinterInput> | PrintedPhotoCreateWithoutPrinterInput[] | PrintedPhotoUncheckedCreateWithoutPrinterInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPrinterInput | PrintedPhotoCreateOrConnectWithoutPrinterInput[]
    upsert?: PrintedPhotoUpsertWithWhereUniqueWithoutPrinterInput | PrintedPhotoUpsertWithWhereUniqueWithoutPrinterInput[]
    createMany?: PrintedPhotoCreateManyPrinterInputEnvelope
    set?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    disconnect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    delete?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    update?: PrintedPhotoUpdateWithWhereUniqueWithoutPrinterInput | PrintedPhotoUpdateWithWhereUniqueWithoutPrinterInput[]
    updateMany?: PrintedPhotoUpdateManyWithWhereWithoutPrinterInput | PrintedPhotoUpdateManyWithWhereWithoutPrinterInput[]
    deleteMany?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
  }

  export type CashRegisterUncheckedUpdateManyWithoutSoldByUserNestedInput = {
    create?: XOR<CashRegisterCreateWithoutSoldByUserInput, CashRegisterUncheckedCreateWithoutSoldByUserInput> | CashRegisterCreateWithoutSoldByUserInput[] | CashRegisterUncheckedCreateWithoutSoldByUserInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldByUserInput | CashRegisterCreateOrConnectWithoutSoldByUserInput[]
    upsert?: CashRegisterUpsertWithWhereUniqueWithoutSoldByUserInput | CashRegisterUpsertWithWhereUniqueWithoutSoldByUserInput[]
    createMany?: CashRegisterCreateManySoldByUserInputEnvelope
    set?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    disconnect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    delete?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    update?: CashRegisterUpdateWithWhereUniqueWithoutSoldByUserInput | CashRegisterUpdateWithWhereUniqueWithoutSoldByUserInput[]
    updateMany?: CashRegisterUpdateManyWithWhereWithoutSoldByUserInput | CashRegisterUpdateManyWithWhereWithoutSoldByUserInput[]
    deleteMany?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
  }

  export type PhotoCreateNestedManyWithoutTableInput = {
    create?: XOR<PhotoCreateWithoutTableInput, PhotoUncheckedCreateWithoutTableInput> | PhotoCreateWithoutTableInput[] | PhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutTableInput | PhotoCreateOrConnectWithoutTableInput[]
    createMany?: PhotoCreateManyTableInputEnvelope
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
  }

  export type PrintedPhotoCreateNestedManyWithoutTableInput = {
    create?: XOR<PrintedPhotoCreateWithoutTableInput, PrintedPhotoUncheckedCreateWithoutTableInput> | PrintedPhotoCreateWithoutTableInput[] | PrintedPhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutTableInput | PrintedPhotoCreateOrConnectWithoutTableInput[]
    createMany?: PrintedPhotoCreateManyTableInputEnvelope
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
  }

  export type CashRegisterCreateNestedManyWithoutTableInput = {
    create?: XOR<CashRegisterCreateWithoutTableInput, CashRegisterUncheckedCreateWithoutTableInput> | CashRegisterCreateWithoutTableInput[] | CashRegisterUncheckedCreateWithoutTableInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutTableInput | CashRegisterCreateOrConnectWithoutTableInput[]
    createMany?: CashRegisterCreateManyTableInputEnvelope
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
  }

  export type PhotoUncheckedCreateNestedManyWithoutTableInput = {
    create?: XOR<PhotoCreateWithoutTableInput, PhotoUncheckedCreateWithoutTableInput> | PhotoCreateWithoutTableInput[] | PhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutTableInput | PhotoCreateOrConnectWithoutTableInput[]
    createMany?: PhotoCreateManyTableInputEnvelope
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
  }

  export type PrintedPhotoUncheckedCreateNestedManyWithoutTableInput = {
    create?: XOR<PrintedPhotoCreateWithoutTableInput, PrintedPhotoUncheckedCreateWithoutTableInput> | PrintedPhotoCreateWithoutTableInput[] | PrintedPhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutTableInput | PrintedPhotoCreateOrConnectWithoutTableInput[]
    createMany?: PrintedPhotoCreateManyTableInputEnvelope
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
  }

  export type CashRegisterUncheckedCreateNestedManyWithoutTableInput = {
    create?: XOR<CashRegisterCreateWithoutTableInput, CashRegisterUncheckedCreateWithoutTableInput> | CashRegisterCreateWithoutTableInput[] | CashRegisterUncheckedCreateWithoutTableInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutTableInput | CashRegisterCreateOrConnectWithoutTableInput[]
    createMany?: CashRegisterCreateManyTableInputEnvelope
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type PhotoUpdateManyWithoutTableNestedInput = {
    create?: XOR<PhotoCreateWithoutTableInput, PhotoUncheckedCreateWithoutTableInput> | PhotoCreateWithoutTableInput[] | PhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutTableInput | PhotoCreateOrConnectWithoutTableInput[]
    upsert?: PhotoUpsertWithWhereUniqueWithoutTableInput | PhotoUpsertWithWhereUniqueWithoutTableInput[]
    createMany?: PhotoCreateManyTableInputEnvelope
    set?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    disconnect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    delete?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    update?: PhotoUpdateWithWhereUniqueWithoutTableInput | PhotoUpdateWithWhereUniqueWithoutTableInput[]
    updateMany?: PhotoUpdateManyWithWhereWithoutTableInput | PhotoUpdateManyWithWhereWithoutTableInput[]
    deleteMany?: PhotoScalarWhereInput | PhotoScalarWhereInput[]
  }

  export type PrintedPhotoUpdateManyWithoutTableNestedInput = {
    create?: XOR<PrintedPhotoCreateWithoutTableInput, PrintedPhotoUncheckedCreateWithoutTableInput> | PrintedPhotoCreateWithoutTableInput[] | PrintedPhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutTableInput | PrintedPhotoCreateOrConnectWithoutTableInput[]
    upsert?: PrintedPhotoUpsertWithWhereUniqueWithoutTableInput | PrintedPhotoUpsertWithWhereUniqueWithoutTableInput[]
    createMany?: PrintedPhotoCreateManyTableInputEnvelope
    set?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    disconnect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    delete?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    update?: PrintedPhotoUpdateWithWhereUniqueWithoutTableInput | PrintedPhotoUpdateWithWhereUniqueWithoutTableInput[]
    updateMany?: PrintedPhotoUpdateManyWithWhereWithoutTableInput | PrintedPhotoUpdateManyWithWhereWithoutTableInput[]
    deleteMany?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
  }

  export type CashRegisterUpdateManyWithoutTableNestedInput = {
    create?: XOR<CashRegisterCreateWithoutTableInput, CashRegisterUncheckedCreateWithoutTableInput> | CashRegisterCreateWithoutTableInput[] | CashRegisterUncheckedCreateWithoutTableInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutTableInput | CashRegisterCreateOrConnectWithoutTableInput[]
    upsert?: CashRegisterUpsertWithWhereUniqueWithoutTableInput | CashRegisterUpsertWithWhereUniqueWithoutTableInput[]
    createMany?: CashRegisterCreateManyTableInputEnvelope
    set?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    disconnect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    delete?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    update?: CashRegisterUpdateWithWhereUniqueWithoutTableInput | CashRegisterUpdateWithWhereUniqueWithoutTableInput[]
    updateMany?: CashRegisterUpdateManyWithWhereWithoutTableInput | CashRegisterUpdateManyWithWhereWithoutTableInput[]
    deleteMany?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
  }

  export type PhotoUncheckedUpdateManyWithoutTableNestedInput = {
    create?: XOR<PhotoCreateWithoutTableInput, PhotoUncheckedCreateWithoutTableInput> | PhotoCreateWithoutTableInput[] | PhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutTableInput | PhotoCreateOrConnectWithoutTableInput[]
    upsert?: PhotoUpsertWithWhereUniqueWithoutTableInput | PhotoUpsertWithWhereUniqueWithoutTableInput[]
    createMany?: PhotoCreateManyTableInputEnvelope
    set?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    disconnect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    delete?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    update?: PhotoUpdateWithWhereUniqueWithoutTableInput | PhotoUpdateWithWhereUniqueWithoutTableInput[]
    updateMany?: PhotoUpdateManyWithWhereWithoutTableInput | PhotoUpdateManyWithWhereWithoutTableInput[]
    deleteMany?: PhotoScalarWhereInput | PhotoScalarWhereInput[]
  }

  export type PrintedPhotoUncheckedUpdateManyWithoutTableNestedInput = {
    create?: XOR<PrintedPhotoCreateWithoutTableInput, PrintedPhotoUncheckedCreateWithoutTableInput> | PrintedPhotoCreateWithoutTableInput[] | PrintedPhotoUncheckedCreateWithoutTableInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutTableInput | PrintedPhotoCreateOrConnectWithoutTableInput[]
    upsert?: PrintedPhotoUpsertWithWhereUniqueWithoutTableInput | PrintedPhotoUpsertWithWhereUniqueWithoutTableInput[]
    createMany?: PrintedPhotoCreateManyTableInputEnvelope
    set?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    disconnect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    delete?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    update?: PrintedPhotoUpdateWithWhereUniqueWithoutTableInput | PrintedPhotoUpdateWithWhereUniqueWithoutTableInput[]
    updateMany?: PrintedPhotoUpdateManyWithWhereWithoutTableInput | PrintedPhotoUpdateManyWithWhereWithoutTableInput[]
    deleteMany?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
  }

  export type CashRegisterUncheckedUpdateManyWithoutTableNestedInput = {
    create?: XOR<CashRegisterCreateWithoutTableInput, CashRegisterUncheckedCreateWithoutTableInput> | CashRegisterCreateWithoutTableInput[] | CashRegisterUncheckedCreateWithoutTableInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutTableInput | CashRegisterCreateOrConnectWithoutTableInput[]
    upsert?: CashRegisterUpsertWithWhereUniqueWithoutTableInput | CashRegisterUpsertWithWhereUniqueWithoutTableInput[]
    createMany?: CashRegisterCreateManyTableInputEnvelope
    set?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    disconnect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    delete?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    update?: CashRegisterUpdateWithWhereUniqueWithoutTableInput | CashRegisterUpdateWithWhereUniqueWithoutTableInput[]
    updateMany?: CashRegisterUpdateManyWithWhereWithoutTableInput | CashRegisterUpdateManyWithWhereWithoutTableInput[]
    deleteMany?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
  }

  export type TableCreateNestedOneWithoutPhotosInput = {
    create?: XOR<TableCreateWithoutPhotosInput, TableUncheckedCreateWithoutPhotosInput>
    connectOrCreate?: TableCreateOrConnectWithoutPhotosInput
    connect?: TableWhereUniqueInput
  }

  export type PrintedPhotoCreateNestedManyWithoutPhotoInput = {
    create?: XOR<PrintedPhotoCreateWithoutPhotoInput, PrintedPhotoUncheckedCreateWithoutPhotoInput> | PrintedPhotoCreateWithoutPhotoInput[] | PrintedPhotoUncheckedCreateWithoutPhotoInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPhotoInput | PrintedPhotoCreateOrConnectWithoutPhotoInput[]
    createMany?: PrintedPhotoCreateManyPhotoInputEnvelope
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
  }

  export type CashRegisterCreateNestedManyWithoutSoldPhotosInput = {
    create?: XOR<CashRegisterCreateWithoutSoldPhotosInput, CashRegisterUncheckedCreateWithoutSoldPhotosInput> | CashRegisterCreateWithoutSoldPhotosInput[] | CashRegisterUncheckedCreateWithoutSoldPhotosInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldPhotosInput | CashRegisterCreateOrConnectWithoutSoldPhotosInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
  }

  export type PrintedPhotoUncheckedCreateNestedManyWithoutPhotoInput = {
    create?: XOR<PrintedPhotoCreateWithoutPhotoInput, PrintedPhotoUncheckedCreateWithoutPhotoInput> | PrintedPhotoCreateWithoutPhotoInput[] | PrintedPhotoUncheckedCreateWithoutPhotoInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPhotoInput | PrintedPhotoCreateOrConnectWithoutPhotoInput[]
    createMany?: PrintedPhotoCreateManyPhotoInputEnvelope
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
  }

  export type CashRegisterUncheckedCreateNestedManyWithoutSoldPhotosInput = {
    create?: XOR<CashRegisterCreateWithoutSoldPhotosInput, CashRegisterUncheckedCreateWithoutSoldPhotosInput> | CashRegisterCreateWithoutSoldPhotosInput[] | CashRegisterUncheckedCreateWithoutSoldPhotosInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldPhotosInput | CashRegisterCreateOrConnectWithoutSoldPhotosInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type TableUpdateOneRequiredWithoutPhotosNestedInput = {
    create?: XOR<TableCreateWithoutPhotosInput, TableUncheckedCreateWithoutPhotosInput>
    connectOrCreate?: TableCreateOrConnectWithoutPhotosInput
    upsert?: TableUpsertWithoutPhotosInput
    connect?: TableWhereUniqueInput
    update?: XOR<XOR<TableUpdateToOneWithWhereWithoutPhotosInput, TableUpdateWithoutPhotosInput>, TableUncheckedUpdateWithoutPhotosInput>
  }

  export type PrintedPhotoUpdateManyWithoutPhotoNestedInput = {
    create?: XOR<PrintedPhotoCreateWithoutPhotoInput, PrintedPhotoUncheckedCreateWithoutPhotoInput> | PrintedPhotoCreateWithoutPhotoInput[] | PrintedPhotoUncheckedCreateWithoutPhotoInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPhotoInput | PrintedPhotoCreateOrConnectWithoutPhotoInput[]
    upsert?: PrintedPhotoUpsertWithWhereUniqueWithoutPhotoInput | PrintedPhotoUpsertWithWhereUniqueWithoutPhotoInput[]
    createMany?: PrintedPhotoCreateManyPhotoInputEnvelope
    set?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    disconnect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    delete?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    update?: PrintedPhotoUpdateWithWhereUniqueWithoutPhotoInput | PrintedPhotoUpdateWithWhereUniqueWithoutPhotoInput[]
    updateMany?: PrintedPhotoUpdateManyWithWhereWithoutPhotoInput | PrintedPhotoUpdateManyWithWhereWithoutPhotoInput[]
    deleteMany?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
  }

  export type CashRegisterUpdateManyWithoutSoldPhotosNestedInput = {
    create?: XOR<CashRegisterCreateWithoutSoldPhotosInput, CashRegisterUncheckedCreateWithoutSoldPhotosInput> | CashRegisterCreateWithoutSoldPhotosInput[] | CashRegisterUncheckedCreateWithoutSoldPhotosInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldPhotosInput | CashRegisterCreateOrConnectWithoutSoldPhotosInput[]
    upsert?: CashRegisterUpsertWithWhereUniqueWithoutSoldPhotosInput | CashRegisterUpsertWithWhereUniqueWithoutSoldPhotosInput[]
    set?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    disconnect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    delete?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    update?: CashRegisterUpdateWithWhereUniqueWithoutSoldPhotosInput | CashRegisterUpdateWithWhereUniqueWithoutSoldPhotosInput[]
    updateMany?: CashRegisterUpdateManyWithWhereWithoutSoldPhotosInput | CashRegisterUpdateManyWithWhereWithoutSoldPhotosInput[]
    deleteMany?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
  }

  export type PrintedPhotoUncheckedUpdateManyWithoutPhotoNestedInput = {
    create?: XOR<PrintedPhotoCreateWithoutPhotoInput, PrintedPhotoUncheckedCreateWithoutPhotoInput> | PrintedPhotoCreateWithoutPhotoInput[] | PrintedPhotoUncheckedCreateWithoutPhotoInput[]
    connectOrCreate?: PrintedPhotoCreateOrConnectWithoutPhotoInput | PrintedPhotoCreateOrConnectWithoutPhotoInput[]
    upsert?: PrintedPhotoUpsertWithWhereUniqueWithoutPhotoInput | PrintedPhotoUpsertWithWhereUniqueWithoutPhotoInput[]
    createMany?: PrintedPhotoCreateManyPhotoInputEnvelope
    set?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    disconnect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    delete?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    connect?: PrintedPhotoWhereUniqueInput | PrintedPhotoWhereUniqueInput[]
    update?: PrintedPhotoUpdateWithWhereUniqueWithoutPhotoInput | PrintedPhotoUpdateWithWhereUniqueWithoutPhotoInput[]
    updateMany?: PrintedPhotoUpdateManyWithWhereWithoutPhotoInput | PrintedPhotoUpdateManyWithWhereWithoutPhotoInput[]
    deleteMany?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
  }

  export type CashRegisterUncheckedUpdateManyWithoutSoldPhotosNestedInput = {
    create?: XOR<CashRegisterCreateWithoutSoldPhotosInput, CashRegisterUncheckedCreateWithoutSoldPhotosInput> | CashRegisterCreateWithoutSoldPhotosInput[] | CashRegisterUncheckedCreateWithoutSoldPhotosInput[]
    connectOrCreate?: CashRegisterCreateOrConnectWithoutSoldPhotosInput | CashRegisterCreateOrConnectWithoutSoldPhotosInput[]
    upsert?: CashRegisterUpsertWithWhereUniqueWithoutSoldPhotosInput | CashRegisterUpsertWithWhereUniqueWithoutSoldPhotosInput[]
    set?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    disconnect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    delete?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    connect?: CashRegisterWhereUniqueInput | CashRegisterWhereUniqueInput[]
    update?: CashRegisterUpdateWithWhereUniqueWithoutSoldPhotosInput | CashRegisterUpdateWithWhereUniqueWithoutSoldPhotosInput[]
    updateMany?: CashRegisterUpdateManyWithWhereWithoutSoldPhotosInput | CashRegisterUpdateManyWithWhereWithoutSoldPhotosInput[]
    deleteMany?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
  }

  export type PhotoCreateNestedOneWithoutPrintedPhotosInput = {
    create?: XOR<PhotoCreateWithoutPrintedPhotosInput, PhotoUncheckedCreateWithoutPrintedPhotosInput>
    connectOrCreate?: PhotoCreateOrConnectWithoutPrintedPhotosInput
    connect?: PhotoWhereUniqueInput
  }

  export type TableCreateNestedOneWithoutPrintedPhotosInput = {
    create?: XOR<TableCreateWithoutPrintedPhotosInput, TableUncheckedCreateWithoutPrintedPhotosInput>
    connectOrCreate?: TableCreateOrConnectWithoutPrintedPhotosInput
    connect?: TableWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutPrintedPhotosInput = {
    create?: XOR<UserCreateWithoutPrintedPhotosInput, UserUncheckedCreateWithoutPrintedPhotosInput>
    connectOrCreate?: UserCreateOrConnectWithoutPrintedPhotosInput
    connect?: UserWhereUniqueInput
  }

  export type PhotoUpdateOneRequiredWithoutPrintedPhotosNestedInput = {
    create?: XOR<PhotoCreateWithoutPrintedPhotosInput, PhotoUncheckedCreateWithoutPrintedPhotosInput>
    connectOrCreate?: PhotoCreateOrConnectWithoutPrintedPhotosInput
    upsert?: PhotoUpsertWithoutPrintedPhotosInput
    connect?: PhotoWhereUniqueInput
    update?: XOR<XOR<PhotoUpdateToOneWithWhereWithoutPrintedPhotosInput, PhotoUpdateWithoutPrintedPhotosInput>, PhotoUncheckedUpdateWithoutPrintedPhotosInput>
  }

  export type TableUpdateOneRequiredWithoutPrintedPhotosNestedInput = {
    create?: XOR<TableCreateWithoutPrintedPhotosInput, TableUncheckedCreateWithoutPrintedPhotosInput>
    connectOrCreate?: TableCreateOrConnectWithoutPrintedPhotosInput
    upsert?: TableUpsertWithoutPrintedPhotosInput
    connect?: TableWhereUniqueInput
    update?: XOR<XOR<TableUpdateToOneWithWhereWithoutPrintedPhotosInput, TableUpdateWithoutPrintedPhotosInput>, TableUncheckedUpdateWithoutPrintedPhotosInput>
  }

  export type UserUpdateOneWithoutPrintedPhotosNestedInput = {
    create?: XOR<UserCreateWithoutPrintedPhotosInput, UserUncheckedCreateWithoutPrintedPhotosInput>
    connectOrCreate?: UserCreateOrConnectWithoutPrintedPhotosInput
    upsert?: UserUpsertWithoutPrintedPhotosInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPrintedPhotosInput, UserUpdateWithoutPrintedPhotosInput>, UserUncheckedUpdateWithoutPrintedPhotosInput>
  }

  export type PhotoCreateNestedManyWithoutCashRegistersInput = {
    create?: XOR<PhotoCreateWithoutCashRegistersInput, PhotoUncheckedCreateWithoutCashRegistersInput> | PhotoCreateWithoutCashRegistersInput[] | PhotoUncheckedCreateWithoutCashRegistersInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutCashRegistersInput | PhotoCreateOrConnectWithoutCashRegistersInput[]
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutCashRegistersInput = {
    create?: XOR<UserCreateWithoutCashRegistersInput, UserUncheckedCreateWithoutCashRegistersInput>
    connectOrCreate?: UserCreateOrConnectWithoutCashRegistersInput
    connect?: UserWhereUniqueInput
  }

  export type TableCreateNestedOneWithoutCashRegistersInput = {
    create?: XOR<TableCreateWithoutCashRegistersInput, TableUncheckedCreateWithoutCashRegistersInput>
    connectOrCreate?: TableCreateOrConnectWithoutCashRegistersInput
    connect?: TableWhereUniqueInput
  }

  export type PhotoUncheckedCreateNestedManyWithoutCashRegistersInput = {
    create?: XOR<PhotoCreateWithoutCashRegistersInput, PhotoUncheckedCreateWithoutCashRegistersInput> | PhotoCreateWithoutCashRegistersInput[] | PhotoUncheckedCreateWithoutCashRegistersInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutCashRegistersInput | PhotoCreateOrConnectWithoutCashRegistersInput[]
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EnumPaymentTypeFieldUpdateOperationsInput = {
    set?: $Enums.PaymentType
  }

  export type PhotoUpdateManyWithoutCashRegistersNestedInput = {
    create?: XOR<PhotoCreateWithoutCashRegistersInput, PhotoUncheckedCreateWithoutCashRegistersInput> | PhotoCreateWithoutCashRegistersInput[] | PhotoUncheckedCreateWithoutCashRegistersInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutCashRegistersInput | PhotoCreateOrConnectWithoutCashRegistersInput[]
    upsert?: PhotoUpsertWithWhereUniqueWithoutCashRegistersInput | PhotoUpsertWithWhereUniqueWithoutCashRegistersInput[]
    set?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    disconnect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    delete?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    update?: PhotoUpdateWithWhereUniqueWithoutCashRegistersInput | PhotoUpdateWithWhereUniqueWithoutCashRegistersInput[]
    updateMany?: PhotoUpdateManyWithWhereWithoutCashRegistersInput | PhotoUpdateManyWithWhereWithoutCashRegistersInput[]
    deleteMany?: PhotoScalarWhereInput | PhotoScalarWhereInput[]
  }

  export type UserUpdateOneRequiredWithoutCashRegistersNestedInput = {
    create?: XOR<UserCreateWithoutCashRegistersInput, UserUncheckedCreateWithoutCashRegistersInput>
    connectOrCreate?: UserCreateOrConnectWithoutCashRegistersInput
    upsert?: UserUpsertWithoutCashRegistersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCashRegistersInput, UserUpdateWithoutCashRegistersInput>, UserUncheckedUpdateWithoutCashRegistersInput>
  }

  export type TableUpdateOneRequiredWithoutCashRegistersNestedInput = {
    create?: XOR<TableCreateWithoutCashRegistersInput, TableUncheckedCreateWithoutCashRegistersInput>
    connectOrCreate?: TableCreateOrConnectWithoutCashRegistersInput
    upsert?: TableUpsertWithoutCashRegistersInput
    connect?: TableWhereUniqueInput
    update?: XOR<XOR<TableUpdateToOneWithWhereWithoutCashRegistersInput, TableUpdateWithoutCashRegistersInput>, TableUncheckedUpdateWithoutCashRegistersInput>
  }

  export type PhotoUncheckedUpdateManyWithoutCashRegistersNestedInput = {
    create?: XOR<PhotoCreateWithoutCashRegistersInput, PhotoUncheckedCreateWithoutCashRegistersInput> | PhotoCreateWithoutCashRegistersInput[] | PhotoUncheckedCreateWithoutCashRegistersInput[]
    connectOrCreate?: PhotoCreateOrConnectWithoutCashRegistersInput | PhotoCreateOrConnectWithoutCashRegistersInput[]
    upsert?: PhotoUpsertWithWhereUniqueWithoutCashRegistersInput | PhotoUpsertWithWhereUniqueWithoutCashRegistersInput[]
    set?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    disconnect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    delete?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    connect?: PhotoWhereUniqueInput | PhotoWhereUniqueInput[]
    update?: PhotoUpdateWithWhereUniqueWithoutCashRegistersInput | PhotoUpdateWithWhereUniqueWithoutCashRegistersInput[]
    updateMany?: PhotoUpdateManyWithWhereWithoutCashRegistersInput | PhotoUpdateManyWithWhereWithoutCashRegistersInput[]
    deleteMany?: PhotoScalarWhereInput | PhotoScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedEnumPaymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[]
    notIn?: $Enums.PaymentType[]
    not?: NestedEnumPaymentTypeFilter<$PrismaModel> | $Enums.PaymentType
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumPaymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[]
    notIn?: $Enums.PaymentType[]
    not?: NestedEnumPaymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentTypeFilter<$PrismaModel>
  }

  export type PrintedPhotoCreateWithoutPrinterInput = {
    printedAt?: Date | string
    quantity?: number
    notes?: string | null
    isSold?: boolean
    photo: PhotoCreateNestedOneWithoutPrintedPhotosInput
    table: TableCreateNestedOneWithoutPrintedPhotosInput
  }

  export type PrintedPhotoUncheckedCreateWithoutPrinterInput = {
    id?: number
    photoId: number
    tableId: number
    printedAt?: Date | string
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type PrintedPhotoCreateOrConnectWithoutPrinterInput = {
    where: PrintedPhotoWhereUniqueInput
    create: XOR<PrintedPhotoCreateWithoutPrinterInput, PrintedPhotoUncheckedCreateWithoutPrinterInput>
  }

  export type PrintedPhotoCreateManyPrinterInputEnvelope = {
    data: PrintedPhotoCreateManyPrinterInput | PrintedPhotoCreateManyPrinterInput[]
    skipDuplicates?: boolean
  }

  export type CashRegisterCreateWithoutSoldByUserInput = {
    registerDate?: Date | string
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldPhotos?: PhotoCreateNestedManyWithoutCashRegistersInput
    table: TableCreateNestedOneWithoutCashRegistersInput
  }

  export type CashRegisterUncheckedCreateWithoutSoldByUserInput = {
    id?: number
    registerDate?: Date | string
    tableId: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldPhotos?: PhotoUncheckedCreateNestedManyWithoutCashRegistersInput
  }

  export type CashRegisterCreateOrConnectWithoutSoldByUserInput = {
    where: CashRegisterWhereUniqueInput
    create: XOR<CashRegisterCreateWithoutSoldByUserInput, CashRegisterUncheckedCreateWithoutSoldByUserInput>
  }

  export type CashRegisterCreateManySoldByUserInputEnvelope = {
    data: CashRegisterCreateManySoldByUserInput | CashRegisterCreateManySoldByUserInput[]
    skipDuplicates?: boolean
  }

  export type PrintedPhotoUpsertWithWhereUniqueWithoutPrinterInput = {
    where: PrintedPhotoWhereUniqueInput
    update: XOR<PrintedPhotoUpdateWithoutPrinterInput, PrintedPhotoUncheckedUpdateWithoutPrinterInput>
    create: XOR<PrintedPhotoCreateWithoutPrinterInput, PrintedPhotoUncheckedCreateWithoutPrinterInput>
  }

  export type PrintedPhotoUpdateWithWhereUniqueWithoutPrinterInput = {
    where: PrintedPhotoWhereUniqueInput
    data: XOR<PrintedPhotoUpdateWithoutPrinterInput, PrintedPhotoUncheckedUpdateWithoutPrinterInput>
  }

  export type PrintedPhotoUpdateManyWithWhereWithoutPrinterInput = {
    where: PrintedPhotoScalarWhereInput
    data: XOR<PrintedPhotoUpdateManyMutationInput, PrintedPhotoUncheckedUpdateManyWithoutPrinterInput>
  }

  export type PrintedPhotoScalarWhereInput = {
    AND?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
    OR?: PrintedPhotoScalarWhereInput[]
    NOT?: PrintedPhotoScalarWhereInput | PrintedPhotoScalarWhereInput[]
    id?: IntFilter<"PrintedPhoto"> | number
    photoId?: IntFilter<"PrintedPhoto"> | number
    tableId?: IntFilter<"PrintedPhoto"> | number
    printedAt?: DateTimeFilter<"PrintedPhoto"> | Date | string
    printedBy?: IntNullableFilter<"PrintedPhoto"> | number | null
    quantity?: IntFilter<"PrintedPhoto"> | number
    notes?: StringNullableFilter<"PrintedPhoto"> | string | null
    isSold?: BoolFilter<"PrintedPhoto"> | boolean
  }

  export type CashRegisterUpsertWithWhereUniqueWithoutSoldByUserInput = {
    where: CashRegisterWhereUniqueInput
    update: XOR<CashRegisterUpdateWithoutSoldByUserInput, CashRegisterUncheckedUpdateWithoutSoldByUserInput>
    create: XOR<CashRegisterCreateWithoutSoldByUserInput, CashRegisterUncheckedCreateWithoutSoldByUserInput>
  }

  export type CashRegisterUpdateWithWhereUniqueWithoutSoldByUserInput = {
    where: CashRegisterWhereUniqueInput
    data: XOR<CashRegisterUpdateWithoutSoldByUserInput, CashRegisterUncheckedUpdateWithoutSoldByUserInput>
  }

  export type CashRegisterUpdateManyWithWhereWithoutSoldByUserInput = {
    where: CashRegisterScalarWhereInput
    data: XOR<CashRegisterUpdateManyMutationInput, CashRegisterUncheckedUpdateManyWithoutSoldByUserInput>
  }

  export type CashRegisterScalarWhereInput = {
    AND?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
    OR?: CashRegisterScalarWhereInput[]
    NOT?: CashRegisterScalarWhereInput | CashRegisterScalarWhereInput[]
    id?: IntFilter<"CashRegister"> | number
    registerDate?: DateTimeFilter<"CashRegister"> | Date | string
    soldBy?: IntFilter<"CashRegister"> | number
    tableId?: IntFilter<"CashRegister"> | number
    price?: DecimalFilter<"CashRegister"> | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFilter<"CashRegister"> | $Enums.PaymentType
    notes?: StringNullableFilter<"CashRegister"> | string | null
    isDayClosed?: BoolFilter<"CashRegister"> | boolean
  }

  export type PhotoCreateWithoutTableInput = {
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutPhotoInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutSoldPhotosInput
  }

  export type PhotoUncheckedCreateWithoutTableInput = {
    id?: number
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutPhotoInput
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutSoldPhotosInput
  }

  export type PhotoCreateOrConnectWithoutTableInput = {
    where: PhotoWhereUniqueInput
    create: XOR<PhotoCreateWithoutTableInput, PhotoUncheckedCreateWithoutTableInput>
  }

  export type PhotoCreateManyTableInputEnvelope = {
    data: PhotoCreateManyTableInput | PhotoCreateManyTableInput[]
    skipDuplicates?: boolean
  }

  export type PrintedPhotoCreateWithoutTableInput = {
    printedAt?: Date | string
    quantity?: number
    notes?: string | null
    isSold?: boolean
    photo: PhotoCreateNestedOneWithoutPrintedPhotosInput
    printer?: UserCreateNestedOneWithoutPrintedPhotosInput
  }

  export type PrintedPhotoUncheckedCreateWithoutTableInput = {
    id?: number
    photoId: number
    printedAt?: Date | string
    printedBy?: number | null
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type PrintedPhotoCreateOrConnectWithoutTableInput = {
    where: PrintedPhotoWhereUniqueInput
    create: XOR<PrintedPhotoCreateWithoutTableInput, PrintedPhotoUncheckedCreateWithoutTableInput>
  }

  export type PrintedPhotoCreateManyTableInputEnvelope = {
    data: PrintedPhotoCreateManyTableInput | PrintedPhotoCreateManyTableInput[]
    skipDuplicates?: boolean
  }

  export type CashRegisterCreateWithoutTableInput = {
    registerDate?: Date | string
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldPhotos?: PhotoCreateNestedManyWithoutCashRegistersInput
    soldByUser: UserCreateNestedOneWithoutCashRegistersInput
  }

  export type CashRegisterUncheckedCreateWithoutTableInput = {
    id?: number
    registerDate?: Date | string
    soldBy: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldPhotos?: PhotoUncheckedCreateNestedManyWithoutCashRegistersInput
  }

  export type CashRegisterCreateOrConnectWithoutTableInput = {
    where: CashRegisterWhereUniqueInput
    create: XOR<CashRegisterCreateWithoutTableInput, CashRegisterUncheckedCreateWithoutTableInput>
  }

  export type CashRegisterCreateManyTableInputEnvelope = {
    data: CashRegisterCreateManyTableInput | CashRegisterCreateManyTableInput[]
    skipDuplicates?: boolean
  }

  export type PhotoUpsertWithWhereUniqueWithoutTableInput = {
    where: PhotoWhereUniqueInput
    update: XOR<PhotoUpdateWithoutTableInput, PhotoUncheckedUpdateWithoutTableInput>
    create: XOR<PhotoCreateWithoutTableInput, PhotoUncheckedCreateWithoutTableInput>
  }

  export type PhotoUpdateWithWhereUniqueWithoutTableInput = {
    where: PhotoWhereUniqueInput
    data: XOR<PhotoUpdateWithoutTableInput, PhotoUncheckedUpdateWithoutTableInput>
  }

  export type PhotoUpdateManyWithWhereWithoutTableInput = {
    where: PhotoScalarWhereInput
    data: XOR<PhotoUpdateManyMutationInput, PhotoUncheckedUpdateManyWithoutTableInput>
  }

  export type PhotoScalarWhereInput = {
    AND?: PhotoScalarWhereInput | PhotoScalarWhereInput[]
    OR?: PhotoScalarWhereInput[]
    NOT?: PhotoScalarWhereInput | PhotoScalarWhereInput[]
    id?: IntFilter<"Photo"> | number
    tableId?: IntFilter<"Photo"> | number
    fileName?: StringFilter<"Photo"> | string
    filePath?: StringFilter<"Photo"> | string
    fileSize?: IntNullableFilter<"Photo"> | number | null
    mimeType?: StringNullableFilter<"Photo"> | string | null
    width?: IntNullableFilter<"Photo"> | number | null
    height?: IntNullableFilter<"Photo"> | number | null
    createdAt?: DateTimeFilter<"Photo"> | Date | string
    isSold?: BoolFilter<"Photo"> | boolean
  }

  export type PrintedPhotoUpsertWithWhereUniqueWithoutTableInput = {
    where: PrintedPhotoWhereUniqueInput
    update: XOR<PrintedPhotoUpdateWithoutTableInput, PrintedPhotoUncheckedUpdateWithoutTableInput>
    create: XOR<PrintedPhotoCreateWithoutTableInput, PrintedPhotoUncheckedCreateWithoutTableInput>
  }

  export type PrintedPhotoUpdateWithWhereUniqueWithoutTableInput = {
    where: PrintedPhotoWhereUniqueInput
    data: XOR<PrintedPhotoUpdateWithoutTableInput, PrintedPhotoUncheckedUpdateWithoutTableInput>
  }

  export type PrintedPhotoUpdateManyWithWhereWithoutTableInput = {
    where: PrintedPhotoScalarWhereInput
    data: XOR<PrintedPhotoUpdateManyMutationInput, PrintedPhotoUncheckedUpdateManyWithoutTableInput>
  }

  export type CashRegisterUpsertWithWhereUniqueWithoutTableInput = {
    where: CashRegisterWhereUniqueInput
    update: XOR<CashRegisterUpdateWithoutTableInput, CashRegisterUncheckedUpdateWithoutTableInput>
    create: XOR<CashRegisterCreateWithoutTableInput, CashRegisterUncheckedCreateWithoutTableInput>
  }

  export type CashRegisterUpdateWithWhereUniqueWithoutTableInput = {
    where: CashRegisterWhereUniqueInput
    data: XOR<CashRegisterUpdateWithoutTableInput, CashRegisterUncheckedUpdateWithoutTableInput>
  }

  export type CashRegisterUpdateManyWithWhereWithoutTableInput = {
    where: CashRegisterScalarWhereInput
    data: XOR<CashRegisterUpdateManyMutationInput, CashRegisterUncheckedUpdateManyWithoutTableInput>
  }

  export type TableCreateWithoutPhotosInput = {
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutTableInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutTableInput
  }

  export type TableUncheckedCreateWithoutPhotosInput = {
    id?: number
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutTableInput
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutTableInput
  }

  export type TableCreateOrConnectWithoutPhotosInput = {
    where: TableWhereUniqueInput
    create: XOR<TableCreateWithoutPhotosInput, TableUncheckedCreateWithoutPhotosInput>
  }

  export type PrintedPhotoCreateWithoutPhotoInput = {
    printedAt?: Date | string
    quantity?: number
    notes?: string | null
    isSold?: boolean
    table: TableCreateNestedOneWithoutPrintedPhotosInput
    printer?: UserCreateNestedOneWithoutPrintedPhotosInput
  }

  export type PrintedPhotoUncheckedCreateWithoutPhotoInput = {
    id?: number
    tableId: number
    printedAt?: Date | string
    printedBy?: number | null
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type PrintedPhotoCreateOrConnectWithoutPhotoInput = {
    where: PrintedPhotoWhereUniqueInput
    create: XOR<PrintedPhotoCreateWithoutPhotoInput, PrintedPhotoUncheckedCreateWithoutPhotoInput>
  }

  export type PrintedPhotoCreateManyPhotoInputEnvelope = {
    data: PrintedPhotoCreateManyPhotoInput | PrintedPhotoCreateManyPhotoInput[]
    skipDuplicates?: boolean
  }

  export type CashRegisterCreateWithoutSoldPhotosInput = {
    registerDate?: Date | string
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
    soldByUser: UserCreateNestedOneWithoutCashRegistersInput
    table: TableCreateNestedOneWithoutCashRegistersInput
  }

  export type CashRegisterUncheckedCreateWithoutSoldPhotosInput = {
    id?: number
    registerDate?: Date | string
    soldBy: number
    tableId: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
  }

  export type CashRegisterCreateOrConnectWithoutSoldPhotosInput = {
    where: CashRegisterWhereUniqueInput
    create: XOR<CashRegisterCreateWithoutSoldPhotosInput, CashRegisterUncheckedCreateWithoutSoldPhotosInput>
  }

  export type TableUpsertWithoutPhotosInput = {
    update: XOR<TableUpdateWithoutPhotosInput, TableUncheckedUpdateWithoutPhotosInput>
    create: XOR<TableCreateWithoutPhotosInput, TableUncheckedCreateWithoutPhotosInput>
    where?: TableWhereInput
  }

  export type TableUpdateToOneWithWhereWithoutPhotosInput = {
    where?: TableWhereInput
    data: XOR<TableUpdateWithoutPhotosInput, TableUncheckedUpdateWithoutPhotosInput>
  }

  export type TableUpdateWithoutPhotosInput = {
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedPhotos?: PrintedPhotoUpdateManyWithoutTableNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutTableNestedInput
  }

  export type TableUncheckedUpdateWithoutPhotosInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutTableNestedInput
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutTableNestedInput
  }

  export type PrintedPhotoUpsertWithWhereUniqueWithoutPhotoInput = {
    where: PrintedPhotoWhereUniqueInput
    update: XOR<PrintedPhotoUpdateWithoutPhotoInput, PrintedPhotoUncheckedUpdateWithoutPhotoInput>
    create: XOR<PrintedPhotoCreateWithoutPhotoInput, PrintedPhotoUncheckedCreateWithoutPhotoInput>
  }

  export type PrintedPhotoUpdateWithWhereUniqueWithoutPhotoInput = {
    where: PrintedPhotoWhereUniqueInput
    data: XOR<PrintedPhotoUpdateWithoutPhotoInput, PrintedPhotoUncheckedUpdateWithoutPhotoInput>
  }

  export type PrintedPhotoUpdateManyWithWhereWithoutPhotoInput = {
    where: PrintedPhotoScalarWhereInput
    data: XOR<PrintedPhotoUpdateManyMutationInput, PrintedPhotoUncheckedUpdateManyWithoutPhotoInput>
  }

  export type CashRegisterUpsertWithWhereUniqueWithoutSoldPhotosInput = {
    where: CashRegisterWhereUniqueInput
    update: XOR<CashRegisterUpdateWithoutSoldPhotosInput, CashRegisterUncheckedUpdateWithoutSoldPhotosInput>
    create: XOR<CashRegisterCreateWithoutSoldPhotosInput, CashRegisterUncheckedCreateWithoutSoldPhotosInput>
  }

  export type CashRegisterUpdateWithWhereUniqueWithoutSoldPhotosInput = {
    where: CashRegisterWhereUniqueInput
    data: XOR<CashRegisterUpdateWithoutSoldPhotosInput, CashRegisterUncheckedUpdateWithoutSoldPhotosInput>
  }

  export type CashRegisterUpdateManyWithWhereWithoutSoldPhotosInput = {
    where: CashRegisterScalarWhereInput
    data: XOR<CashRegisterUpdateManyMutationInput, CashRegisterUncheckedUpdateManyWithoutSoldPhotosInput>
  }

  export type PhotoCreateWithoutPrintedPhotosInput = {
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    table: TableCreateNestedOneWithoutPhotosInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutSoldPhotosInput
  }

  export type PhotoUncheckedCreateWithoutPrintedPhotosInput = {
    id?: number
    tableId: number
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutSoldPhotosInput
  }

  export type PhotoCreateOrConnectWithoutPrintedPhotosInput = {
    where: PhotoWhereUniqueInput
    create: XOR<PhotoCreateWithoutPrintedPhotosInput, PhotoUncheckedCreateWithoutPrintedPhotosInput>
  }

  export type TableCreateWithoutPrintedPhotosInput = {
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    photos?: PhotoCreateNestedManyWithoutTableInput
    cashRegisters?: CashRegisterCreateNestedManyWithoutTableInput
  }

  export type TableUncheckedCreateWithoutPrintedPhotosInput = {
    id?: number
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    photos?: PhotoUncheckedCreateNestedManyWithoutTableInput
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutTableInput
  }

  export type TableCreateOrConnectWithoutPrintedPhotosInput = {
    where: TableWhereUniqueInput
    create: XOR<TableCreateWithoutPrintedPhotosInput, TableUncheckedCreateWithoutPrintedPhotosInput>
  }

  export type UserCreateWithoutPrintedPhotosInput = {
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
    cashRegisters?: CashRegisterCreateNestedManyWithoutSoldByUserInput
  }

  export type UserUncheckedCreateWithoutPrintedPhotosInput = {
    id?: number
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
    cashRegisters?: CashRegisterUncheckedCreateNestedManyWithoutSoldByUserInput
  }

  export type UserCreateOrConnectWithoutPrintedPhotosInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPrintedPhotosInput, UserUncheckedCreateWithoutPrintedPhotosInput>
  }

  export type PhotoUpsertWithoutPrintedPhotosInput = {
    update: XOR<PhotoUpdateWithoutPrintedPhotosInput, PhotoUncheckedUpdateWithoutPrintedPhotosInput>
    create: XOR<PhotoCreateWithoutPrintedPhotosInput, PhotoUncheckedCreateWithoutPrintedPhotosInput>
    where?: PhotoWhereInput
  }

  export type PhotoUpdateToOneWithWhereWithoutPrintedPhotosInput = {
    where?: PhotoWhereInput
    data: XOR<PhotoUpdateWithoutPrintedPhotosInput, PhotoUncheckedUpdateWithoutPrintedPhotosInput>
  }

  export type PhotoUpdateWithoutPrintedPhotosInput = {
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    table?: TableUpdateOneRequiredWithoutPhotosNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutSoldPhotosNestedInput
  }

  export type PhotoUncheckedUpdateWithoutPrintedPhotosInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutSoldPhotosNestedInput
  }

  export type TableUpsertWithoutPrintedPhotosInput = {
    update: XOR<TableUpdateWithoutPrintedPhotosInput, TableUncheckedUpdateWithoutPrintedPhotosInput>
    create: XOR<TableCreateWithoutPrintedPhotosInput, TableUncheckedCreateWithoutPrintedPhotosInput>
    where?: TableWhereInput
  }

  export type TableUpdateToOneWithWhereWithoutPrintedPhotosInput = {
    where?: TableWhereInput
    data: XOR<TableUpdateWithoutPrintedPhotosInput, TableUncheckedUpdateWithoutPrintedPhotosInput>
  }

  export type TableUpdateWithoutPrintedPhotosInput = {
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    photos?: PhotoUpdateManyWithoutTableNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutTableNestedInput
  }

  export type TableUncheckedUpdateWithoutPrintedPhotosInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    photos?: PhotoUncheckedUpdateManyWithoutTableNestedInput
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutTableNestedInput
  }

  export type UserUpsertWithoutPrintedPhotosInput = {
    update: XOR<UserUpdateWithoutPrintedPhotosInput, UserUncheckedUpdateWithoutPrintedPhotosInput>
    create: XOR<UserCreateWithoutPrintedPhotosInput, UserUncheckedCreateWithoutPrintedPhotosInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPrintedPhotosInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPrintedPhotosInput, UserUncheckedUpdateWithoutPrintedPhotosInput>
  }

  export type UserUpdateWithoutPrintedPhotosInput = {
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cashRegisters?: CashRegisterUpdateManyWithoutSoldByUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPrintedPhotosInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutSoldByUserNestedInput
  }

  export type PhotoCreateWithoutCashRegistersInput = {
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    table: TableCreateNestedOneWithoutPhotosInput
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutPhotoInput
  }

  export type PhotoUncheckedCreateWithoutCashRegistersInput = {
    id?: number
    tableId: number
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutPhotoInput
  }

  export type PhotoCreateOrConnectWithoutCashRegistersInput = {
    where: PhotoWhereUniqueInput
    create: XOR<PhotoCreateWithoutCashRegistersInput, PhotoUncheckedCreateWithoutCashRegistersInput>
  }

  export type UserCreateWithoutCashRegistersInput = {
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutPrinterInput
  }

  export type UserUncheckedCreateWithoutCashRegistersInput = {
    id?: number
    name: string
    username: string
    passwordHash: string
    role?: $Enums.Role
    createdAt?: Date | string
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutPrinterInput
  }

  export type UserCreateOrConnectWithoutCashRegistersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCashRegistersInput, UserUncheckedCreateWithoutCashRegistersInput>
  }

  export type TableCreateWithoutCashRegistersInput = {
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    photos?: PhotoCreateNestedManyWithoutTableInput
    printedPhotos?: PrintedPhotoCreateNestedManyWithoutTableInput
  }

  export type TableUncheckedCreateWithoutCashRegistersInput = {
    id?: number
    code: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    photos?: PhotoUncheckedCreateNestedManyWithoutTableInput
    printedPhotos?: PrintedPhotoUncheckedCreateNestedManyWithoutTableInput
  }

  export type TableCreateOrConnectWithoutCashRegistersInput = {
    where: TableWhereUniqueInput
    create: XOR<TableCreateWithoutCashRegistersInput, TableUncheckedCreateWithoutCashRegistersInput>
  }

  export type PhotoUpsertWithWhereUniqueWithoutCashRegistersInput = {
    where: PhotoWhereUniqueInput
    update: XOR<PhotoUpdateWithoutCashRegistersInput, PhotoUncheckedUpdateWithoutCashRegistersInput>
    create: XOR<PhotoCreateWithoutCashRegistersInput, PhotoUncheckedCreateWithoutCashRegistersInput>
  }

  export type PhotoUpdateWithWhereUniqueWithoutCashRegistersInput = {
    where: PhotoWhereUniqueInput
    data: XOR<PhotoUpdateWithoutCashRegistersInput, PhotoUncheckedUpdateWithoutCashRegistersInput>
  }

  export type PhotoUpdateManyWithWhereWithoutCashRegistersInput = {
    where: PhotoScalarWhereInput
    data: XOR<PhotoUpdateManyMutationInput, PhotoUncheckedUpdateManyWithoutCashRegistersInput>
  }

  export type UserUpsertWithoutCashRegistersInput = {
    update: XOR<UserUpdateWithoutCashRegistersInput, UserUncheckedUpdateWithoutCashRegistersInput>
    create: XOR<UserCreateWithoutCashRegistersInput, UserUncheckedCreateWithoutCashRegistersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCashRegistersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCashRegistersInput, UserUncheckedUpdateWithoutCashRegistersInput>
  }

  export type UserUpdateWithoutCashRegistersInput = {
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedPhotos?: PrintedPhotoUpdateManyWithoutPrinterNestedInput
  }

  export type UserUncheckedUpdateWithoutCashRegistersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutPrinterNestedInput
  }

  export type TableUpsertWithoutCashRegistersInput = {
    update: XOR<TableUpdateWithoutCashRegistersInput, TableUncheckedUpdateWithoutCashRegistersInput>
    create: XOR<TableCreateWithoutCashRegistersInput, TableUncheckedCreateWithoutCashRegistersInput>
    where?: TableWhereInput
  }

  export type TableUpdateToOneWithWhereWithoutCashRegistersInput = {
    where?: TableWhereInput
    data: XOR<TableUpdateWithoutCashRegistersInput, TableUncheckedUpdateWithoutCashRegistersInput>
  }

  export type TableUpdateWithoutCashRegistersInput = {
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    photos?: PhotoUpdateManyWithoutTableNestedInput
    printedPhotos?: PrintedPhotoUpdateManyWithoutTableNestedInput
  }

  export type TableUncheckedUpdateWithoutCashRegistersInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    photos?: PhotoUncheckedUpdateManyWithoutTableNestedInput
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutTableNestedInput
  }

  export type PrintedPhotoCreateManyPrinterInput = {
    id?: number
    photoId: number
    tableId: number
    printedAt?: Date | string
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type CashRegisterCreateManySoldByUserInput = {
    id?: number
    registerDate?: Date | string
    tableId: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
  }

  export type PrintedPhotoUpdateWithoutPrinterInput = {
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
    photo?: PhotoUpdateOneRequiredWithoutPrintedPhotosNestedInput
    table?: TableUpdateOneRequiredWithoutPrintedPhotosNestedInput
  }

  export type PrintedPhotoUncheckedUpdateWithoutPrinterInput = {
    id?: IntFieldUpdateOperationsInput | number
    photoId?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoUncheckedUpdateManyWithoutPrinterInput = {
    id?: IntFieldUpdateOperationsInput | number
    photoId?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CashRegisterUpdateWithoutSoldByUserInput = {
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldPhotos?: PhotoUpdateManyWithoutCashRegistersNestedInput
    table?: TableUpdateOneRequiredWithoutCashRegistersNestedInput
  }

  export type CashRegisterUncheckedUpdateWithoutSoldByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    tableId?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldPhotos?: PhotoUncheckedUpdateManyWithoutCashRegistersNestedInput
  }

  export type CashRegisterUncheckedUpdateManyWithoutSoldByUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    tableId?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PhotoCreateManyTableInput = {
    id?: number
    fileName: string
    filePath: string
    fileSize?: number | null
    mimeType?: string | null
    width?: number | null
    height?: number | null
    createdAt?: Date | string
    isSold?: boolean
  }

  export type PrintedPhotoCreateManyTableInput = {
    id?: number
    photoId: number
    printedAt?: Date | string
    printedBy?: number | null
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type CashRegisterCreateManyTableInput = {
    id?: number
    registerDate?: Date | string
    soldBy: number
    price: Decimal | DecimalJsLike | number | string
    paymentType?: $Enums.PaymentType
    notes?: string | null
    isDayClosed?: boolean
  }

  export type PhotoUpdateWithoutTableInput = {
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    printedPhotos?: PrintedPhotoUpdateManyWithoutPhotoNestedInput
    cashRegisters?: CashRegisterUpdateManyWithoutSoldPhotosNestedInput
  }

  export type PhotoUncheckedUpdateWithoutTableInput = {
    id?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutPhotoNestedInput
    cashRegisters?: CashRegisterUncheckedUpdateManyWithoutSoldPhotosNestedInput
  }

  export type PhotoUncheckedUpdateManyWithoutTableInput = {
    id?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoUpdateWithoutTableInput = {
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
    photo?: PhotoUpdateOneRequiredWithoutPrintedPhotosNestedInput
    printer?: UserUpdateOneWithoutPrintedPhotosNestedInput
  }

  export type PrintedPhotoUncheckedUpdateWithoutTableInput = {
    id?: IntFieldUpdateOperationsInput | number
    photoId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedBy?: NullableIntFieldUpdateOperationsInput | number | null
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoUncheckedUpdateManyWithoutTableInput = {
    id?: IntFieldUpdateOperationsInput | number
    photoId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedBy?: NullableIntFieldUpdateOperationsInput | number | null
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CashRegisterUpdateWithoutTableInput = {
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldPhotos?: PhotoUpdateManyWithoutCashRegistersNestedInput
    soldByUser?: UserUpdateOneRequiredWithoutCashRegistersNestedInput
  }

  export type CashRegisterUncheckedUpdateWithoutTableInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    soldBy?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldPhotos?: PhotoUncheckedUpdateManyWithoutCashRegistersNestedInput
  }

  export type CashRegisterUncheckedUpdateManyWithoutTableInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    soldBy?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoCreateManyPhotoInput = {
    id?: number
    tableId: number
    printedAt?: Date | string
    printedBy?: number | null
    quantity?: number
    notes?: string | null
    isSold?: boolean
  }

  export type PrintedPhotoUpdateWithoutPhotoInput = {
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
    table?: TableUpdateOneRequiredWithoutPrintedPhotosNestedInput
    printer?: UserUpdateOneWithoutPrintedPhotosNestedInput
  }

  export type PrintedPhotoUncheckedUpdateWithoutPhotoInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedBy?: NullableIntFieldUpdateOperationsInput | number | null
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PrintedPhotoUncheckedUpdateManyWithoutPhotoInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    printedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    printedBy?: NullableIntFieldUpdateOperationsInput | number | null
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CashRegisterUpdateWithoutSoldPhotosInput = {
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
    soldByUser?: UserUpdateOneRequiredWithoutCashRegistersNestedInput
    table?: TableUpdateOneRequiredWithoutCashRegistersNestedInput
  }

  export type CashRegisterUncheckedUpdateWithoutSoldPhotosInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    soldBy?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CashRegisterUncheckedUpdateManyWithoutSoldPhotosInput = {
    id?: IntFieldUpdateOperationsInput | number
    registerDate?: DateTimeFieldUpdateOperationsInput | Date | string
    soldBy?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    isDayClosed?: BoolFieldUpdateOperationsInput | boolean
  }

  export type PhotoUpdateWithoutCashRegistersInput = {
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    table?: TableUpdateOneRequiredWithoutPhotosNestedInput
    printedPhotos?: PrintedPhotoUpdateManyWithoutPhotoNestedInput
  }

  export type PhotoUncheckedUpdateWithoutCashRegistersInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
    printedPhotos?: PrintedPhotoUncheckedUpdateManyWithoutPhotoNestedInput
  }

  export type PhotoUncheckedUpdateManyWithoutCashRegistersInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableId?: IntFieldUpdateOperationsInput | number
    fileName?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    width?: NullableIntFieldUpdateOperationsInput | number | null
    height?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isSold?: BoolFieldUpdateOperationsInput | boolean
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use UserCountOutputTypeDefaultArgs instead
     */
    export type UserCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TableCountOutputTypeDefaultArgs instead
     */
    export type TableCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TableCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PhotoCountOutputTypeDefaultArgs instead
     */
    export type PhotoCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PhotoCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CashRegisterCountOutputTypeDefaultArgs instead
     */
    export type CashRegisterCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CashRegisterCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TableDefaultArgs instead
     */
    export type TableArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TableDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PhotoDefaultArgs instead
     */
    export type PhotoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PhotoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PrintedPhotoDefaultArgs instead
     */
    export type PrintedPhotoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PrintedPhotoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CashRegisterDefaultArgs instead
     */
    export type CashRegisterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CashRegisterDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}