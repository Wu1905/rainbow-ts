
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
 * Model model_data
 * 
 */
export type model_data = $Result.DefaultSelection<Prisma.$model_dataPayload>
/**
 * Model model_data_archive
 * 
 */
export type model_data_archive = $Result.DefaultSelection<Prisma.$model_data_archivePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Model_data
 * const model_data = await prisma.model_data.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Model_data
   * const model_data = await prisma.model_data.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.model_data`: Exposes CRUD operations for the **model_data** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Model_data
    * const model_data = await prisma.model_data.findMany()
    * ```
    */
  get model_data(): Prisma.model_dataDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.model_data_archive`: Exposes CRUD operations for the **model_data_archive** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Model_data_archives
    * const model_data_archives = await prisma.model_data_archive.findMany()
    * ```
    */
  get model_data_archive(): Prisma.model_data_archiveDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.13.0
   * Query Engine version: 361e86d0ea4987e9f53a565309b3eed797a6bcbd
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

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
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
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
    model_data: 'model_data',
    model_data_archive: 'model_data_archive'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "model_data" | "model_data_archive"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      model_data: {
        payload: Prisma.$model_dataPayload<ExtArgs>
        fields: Prisma.model_dataFieldRefs
        operations: {
          findUnique: {
            args: Prisma.model_dataFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.model_dataFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>
          }
          findFirst: {
            args: Prisma.model_dataFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.model_dataFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>
          }
          findMany: {
            args: Prisma.model_dataFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>[]
          }
          create: {
            args: Prisma.model_dataCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>
          }
          createMany: {
            args: Prisma.model_dataCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.model_dataCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>[]
          }
          delete: {
            args: Prisma.model_dataDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>
          }
          update: {
            args: Prisma.model_dataUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>
          }
          deleteMany: {
            args: Prisma.model_dataDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.model_dataUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.model_dataUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>[]
          }
          upsert: {
            args: Prisma.model_dataUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_dataPayload>
          }
          aggregate: {
            args: Prisma.Model_dataAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateModel_data>
          }
          groupBy: {
            args: Prisma.model_dataGroupByArgs<ExtArgs>
            result: $Utils.Optional<Model_dataGroupByOutputType>[]
          }
          count: {
            args: Prisma.model_dataCountArgs<ExtArgs>
            result: $Utils.Optional<Model_dataCountAggregateOutputType> | number
          }
        }
      }
      model_data_archive: {
        payload: Prisma.$model_data_archivePayload<ExtArgs>
        fields: Prisma.model_data_archiveFieldRefs
        operations: {
          findUnique: {
            args: Prisma.model_data_archiveFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.model_data_archiveFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>
          }
          findFirst: {
            args: Prisma.model_data_archiveFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.model_data_archiveFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>
          }
          findMany: {
            args: Prisma.model_data_archiveFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>[]
          }
          create: {
            args: Prisma.model_data_archiveCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>
          }
          createMany: {
            args: Prisma.model_data_archiveCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.model_data_archiveCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>[]
          }
          delete: {
            args: Prisma.model_data_archiveDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>
          }
          update: {
            args: Prisma.model_data_archiveUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>
          }
          deleteMany: {
            args: Prisma.model_data_archiveDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.model_data_archiveUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.model_data_archiveUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>[]
          }
          upsert: {
            args: Prisma.model_data_archiveUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$model_data_archivePayload>
          }
          aggregate: {
            args: Prisma.Model_data_archiveAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateModel_data_archive>
          }
          groupBy: {
            args: Prisma.model_data_archiveGroupByArgs<ExtArgs>
            result: $Utils.Optional<Model_data_archiveGroupByOutputType>[]
          }
          count: {
            args: Prisma.model_data_archiveCountArgs<ExtArgs>
            result: $Utils.Optional<Model_data_archiveCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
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
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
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
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    model_data?: model_dataOmit
    model_data_archive?: model_data_archiveOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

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
    | 'updateManyAndReturn'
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
   * Models
   */

  /**
   * Model model_data
   */

  export type AggregateModel_data = {
    _count: Model_dataCountAggregateOutputType | null
    _min: Model_dataMinAggregateOutputType | null
    _max: Model_dataMaxAggregateOutputType | null
  }

  export type Model_dataMinAggregateOutputType = {
    id: string | null
    country: string | null
    id_card: string | null
    phone: string | null
    name: string | null
    model_type: string | null
    data_value: string | null
    upload_time: Date | null
    source: string | null
  }

  export type Model_dataMaxAggregateOutputType = {
    id: string | null
    country: string | null
    id_card: string | null
    phone: string | null
    name: string | null
    model_type: string | null
    data_value: string | null
    upload_time: Date | null
    source: string | null
  }

  export type Model_dataCountAggregateOutputType = {
    id: number
    country: number
    id_card: number
    phone: number
    name: number
    model_type: number
    data_value: number
    upload_time: number
    source: number
    _all: number
  }


  export type Model_dataMinAggregateInputType = {
    id?: true
    country?: true
    id_card?: true
    phone?: true
    name?: true
    model_type?: true
    data_value?: true
    upload_time?: true
    source?: true
  }

  export type Model_dataMaxAggregateInputType = {
    id?: true
    country?: true
    id_card?: true
    phone?: true
    name?: true
    model_type?: true
    data_value?: true
    upload_time?: true
    source?: true
  }

  export type Model_dataCountAggregateInputType = {
    id?: true
    country?: true
    id_card?: true
    phone?: true
    name?: true
    model_type?: true
    data_value?: true
    upload_time?: true
    source?: true
    _all?: true
  }

  export type Model_dataAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which model_data to aggregate.
     */
    where?: model_dataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data to fetch.
     */
    orderBy?: model_dataOrderByWithRelationInput | model_dataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: model_dataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned model_data
    **/
    _count?: true | Model_dataCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Model_dataMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Model_dataMaxAggregateInputType
  }

  export type GetModel_dataAggregateType<T extends Model_dataAggregateArgs> = {
        [P in keyof T & keyof AggregateModel_data]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateModel_data[P]>
      : GetScalarType<T[P], AggregateModel_data[P]>
  }




  export type model_dataGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: model_dataWhereInput
    orderBy?: model_dataOrderByWithAggregationInput | model_dataOrderByWithAggregationInput[]
    by: Model_dataScalarFieldEnum[] | Model_dataScalarFieldEnum
    having?: model_dataScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Model_dataCountAggregateInputType | true
    _min?: Model_dataMinAggregateInputType
    _max?: Model_dataMaxAggregateInputType
  }

  export type Model_dataGroupByOutputType = {
    id: string
    country: string
    id_card: string
    phone: string | null
    name: string | null
    model_type: string
    data_value: string | null
    upload_time: Date
    source: string | null
    _count: Model_dataCountAggregateOutputType | null
    _min: Model_dataMinAggregateOutputType | null
    _max: Model_dataMaxAggregateOutputType | null
  }

  type GetModel_dataGroupByPayload<T extends model_dataGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Model_dataGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Model_dataGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Model_dataGroupByOutputType[P]>
            : GetScalarType<T[P], Model_dataGroupByOutputType[P]>
        }
      >
    >


  export type model_dataSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    source?: boolean
  }, ExtArgs["result"]["model_data"]>

  export type model_dataSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    source?: boolean
  }, ExtArgs["result"]["model_data"]>

  export type model_dataSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    source?: boolean
  }, ExtArgs["result"]["model_data"]>

  export type model_dataSelectScalar = {
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    source?: boolean
  }

  export type model_dataOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "country" | "id_card" | "phone" | "name" | "model_type" | "data_value" | "upload_time" | "source", ExtArgs["result"]["model_data"]>

  export type $model_dataPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "model_data"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      country: string
      id_card: string
      phone: string | null
      name: string | null
      model_type: string
      data_value: string | null
      upload_time: Date
      source: string | null
    }, ExtArgs["result"]["model_data"]>
    composites: {}
  }

  type model_dataGetPayload<S extends boolean | null | undefined | model_dataDefaultArgs> = $Result.GetResult<Prisma.$model_dataPayload, S>

  type model_dataCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<model_dataFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Model_dataCountAggregateInputType | true
    }

  export interface model_dataDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['model_data'], meta: { name: 'model_data' } }
    /**
     * Find zero or one Model_data that matches the filter.
     * @param {model_dataFindUniqueArgs} args - Arguments to find a Model_data
     * @example
     * // Get one Model_data
     * const model_data = await prisma.model_data.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends model_dataFindUniqueArgs>(args: SelectSubset<T, model_dataFindUniqueArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Model_data that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {model_dataFindUniqueOrThrowArgs} args - Arguments to find a Model_data
     * @example
     * // Get one Model_data
     * const model_data = await prisma.model_data.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends model_dataFindUniqueOrThrowArgs>(args: SelectSubset<T, model_dataFindUniqueOrThrowArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Model_data that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_dataFindFirstArgs} args - Arguments to find a Model_data
     * @example
     * // Get one Model_data
     * const model_data = await prisma.model_data.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends model_dataFindFirstArgs>(args?: SelectSubset<T, model_dataFindFirstArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Model_data that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_dataFindFirstOrThrowArgs} args - Arguments to find a Model_data
     * @example
     * // Get one Model_data
     * const model_data = await prisma.model_data.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends model_dataFindFirstOrThrowArgs>(args?: SelectSubset<T, model_dataFindFirstOrThrowArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Model_data that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_dataFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Model_data
     * const model_data = await prisma.model_data.findMany()
     * 
     * // Get first 10 Model_data
     * const model_data = await prisma.model_data.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const model_dataWithIdOnly = await prisma.model_data.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends model_dataFindManyArgs>(args?: SelectSubset<T, model_dataFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Model_data.
     * @param {model_dataCreateArgs} args - Arguments to create a Model_data.
     * @example
     * // Create one Model_data
     * const Model_data = await prisma.model_data.create({
     *   data: {
     *     // ... data to create a Model_data
     *   }
     * })
     * 
     */
    create<T extends model_dataCreateArgs>(args: SelectSubset<T, model_dataCreateArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Model_data.
     * @param {model_dataCreateManyArgs} args - Arguments to create many Model_data.
     * @example
     * // Create many Model_data
     * const model_data = await prisma.model_data.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends model_dataCreateManyArgs>(args?: SelectSubset<T, model_dataCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Model_data and returns the data saved in the database.
     * @param {model_dataCreateManyAndReturnArgs} args - Arguments to create many Model_data.
     * @example
     * // Create many Model_data
     * const model_data = await prisma.model_data.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Model_data and only return the `id`
     * const model_dataWithIdOnly = await prisma.model_data.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends model_dataCreateManyAndReturnArgs>(args?: SelectSubset<T, model_dataCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Model_data.
     * @param {model_dataDeleteArgs} args - Arguments to delete one Model_data.
     * @example
     * // Delete one Model_data
     * const Model_data = await prisma.model_data.delete({
     *   where: {
     *     // ... filter to delete one Model_data
     *   }
     * })
     * 
     */
    delete<T extends model_dataDeleteArgs>(args: SelectSubset<T, model_dataDeleteArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Model_data.
     * @param {model_dataUpdateArgs} args - Arguments to update one Model_data.
     * @example
     * // Update one Model_data
     * const model_data = await prisma.model_data.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends model_dataUpdateArgs>(args: SelectSubset<T, model_dataUpdateArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Model_data.
     * @param {model_dataDeleteManyArgs} args - Arguments to filter Model_data to delete.
     * @example
     * // Delete a few Model_data
     * const { count } = await prisma.model_data.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends model_dataDeleteManyArgs>(args?: SelectSubset<T, model_dataDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Model_data.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_dataUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Model_data
     * const model_data = await prisma.model_data.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends model_dataUpdateManyArgs>(args: SelectSubset<T, model_dataUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Model_data and returns the data updated in the database.
     * @param {model_dataUpdateManyAndReturnArgs} args - Arguments to update many Model_data.
     * @example
     * // Update many Model_data
     * const model_data = await prisma.model_data.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Model_data and only return the `id`
     * const model_dataWithIdOnly = await prisma.model_data.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends model_dataUpdateManyAndReturnArgs>(args: SelectSubset<T, model_dataUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Model_data.
     * @param {model_dataUpsertArgs} args - Arguments to update or create a Model_data.
     * @example
     * // Update or create a Model_data
     * const model_data = await prisma.model_data.upsert({
     *   create: {
     *     // ... data to create a Model_data
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Model_data we want to update
     *   }
     * })
     */
    upsert<T extends model_dataUpsertArgs>(args: SelectSubset<T, model_dataUpsertArgs<ExtArgs>>): Prisma__model_dataClient<$Result.GetResult<Prisma.$model_dataPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Model_data.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_dataCountArgs} args - Arguments to filter Model_data to count.
     * @example
     * // Count the number of Model_data
     * const count = await prisma.model_data.count({
     *   where: {
     *     // ... the filter for the Model_data we want to count
     *   }
     * })
    **/
    count<T extends model_dataCountArgs>(
      args?: Subset<T, model_dataCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Model_dataCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Model_data.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Model_dataAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Model_dataAggregateArgs>(args: Subset<T, Model_dataAggregateArgs>): Prisma.PrismaPromise<GetModel_dataAggregateType<T>>

    /**
     * Group by Model_data.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_dataGroupByArgs} args - Group by arguments.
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
      T extends model_dataGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: model_dataGroupByArgs['orderBy'] }
        : { orderBy?: model_dataGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, model_dataGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetModel_dataGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the model_data model
   */
  readonly fields: model_dataFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for model_data.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__model_dataClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the model_data model
   */
  interface model_dataFieldRefs {
    readonly id: FieldRef<"model_data", 'String'>
    readonly country: FieldRef<"model_data", 'String'>
    readonly id_card: FieldRef<"model_data", 'String'>
    readonly phone: FieldRef<"model_data", 'String'>
    readonly name: FieldRef<"model_data", 'String'>
    readonly model_type: FieldRef<"model_data", 'String'>
    readonly data_value: FieldRef<"model_data", 'String'>
    readonly upload_time: FieldRef<"model_data", 'DateTime'>
    readonly source: FieldRef<"model_data", 'String'>
  }
    

  // Custom InputTypes
  /**
   * model_data findUnique
   */
  export type model_dataFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * Filter, which model_data to fetch.
     */
    where: model_dataWhereUniqueInput
  }

  /**
   * model_data findUniqueOrThrow
   */
  export type model_dataFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * Filter, which model_data to fetch.
     */
    where: model_dataWhereUniqueInput
  }

  /**
   * model_data findFirst
   */
  export type model_dataFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * Filter, which model_data to fetch.
     */
    where?: model_dataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data to fetch.
     */
    orderBy?: model_dataOrderByWithRelationInput | model_dataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for model_data.
     */
    cursor?: model_dataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of model_data.
     */
    distinct?: Model_dataScalarFieldEnum | Model_dataScalarFieldEnum[]
  }

  /**
   * model_data findFirstOrThrow
   */
  export type model_dataFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * Filter, which model_data to fetch.
     */
    where?: model_dataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data to fetch.
     */
    orderBy?: model_dataOrderByWithRelationInput | model_dataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for model_data.
     */
    cursor?: model_dataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of model_data.
     */
    distinct?: Model_dataScalarFieldEnum | Model_dataScalarFieldEnum[]
  }

  /**
   * model_data findMany
   */
  export type model_dataFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * Filter, which model_data to fetch.
     */
    where?: model_dataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data to fetch.
     */
    orderBy?: model_dataOrderByWithRelationInput | model_dataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing model_data.
     */
    cursor?: model_dataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data.
     */
    skip?: number
    distinct?: Model_dataScalarFieldEnum | Model_dataScalarFieldEnum[]
  }

  /**
   * model_data create
   */
  export type model_dataCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * The data needed to create a model_data.
     */
    data: XOR<model_dataCreateInput, model_dataUncheckedCreateInput>
  }

  /**
   * model_data createMany
   */
  export type model_dataCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many model_data.
     */
    data: model_dataCreateManyInput | model_dataCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * model_data createManyAndReturn
   */
  export type model_dataCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * The data used to create many model_data.
     */
    data: model_dataCreateManyInput | model_dataCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * model_data update
   */
  export type model_dataUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * The data needed to update a model_data.
     */
    data: XOR<model_dataUpdateInput, model_dataUncheckedUpdateInput>
    /**
     * Choose, which model_data to update.
     */
    where: model_dataWhereUniqueInput
  }

  /**
   * model_data updateMany
   */
  export type model_dataUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update model_data.
     */
    data: XOR<model_dataUpdateManyMutationInput, model_dataUncheckedUpdateManyInput>
    /**
     * Filter which model_data to update
     */
    where?: model_dataWhereInput
    /**
     * Limit how many model_data to update.
     */
    limit?: number
  }

  /**
   * model_data updateManyAndReturn
   */
  export type model_dataUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * The data used to update model_data.
     */
    data: XOR<model_dataUpdateManyMutationInput, model_dataUncheckedUpdateManyInput>
    /**
     * Filter which model_data to update
     */
    where?: model_dataWhereInput
    /**
     * Limit how many model_data to update.
     */
    limit?: number
  }

  /**
   * model_data upsert
   */
  export type model_dataUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * The filter to search for the model_data to update in case it exists.
     */
    where: model_dataWhereUniqueInput
    /**
     * In case the model_data found by the `where` argument doesn't exist, create a new model_data with this data.
     */
    create: XOR<model_dataCreateInput, model_dataUncheckedCreateInput>
    /**
     * In case the model_data was found with the provided `where` argument, update it with this data.
     */
    update: XOR<model_dataUpdateInput, model_dataUncheckedUpdateInput>
  }

  /**
   * model_data delete
   */
  export type model_dataDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
    /**
     * Filter which model_data to delete.
     */
    where: model_dataWhereUniqueInput
  }

  /**
   * model_data deleteMany
   */
  export type model_dataDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which model_data to delete
     */
    where?: model_dataWhereInput
    /**
     * Limit how many model_data to delete.
     */
    limit?: number
  }

  /**
   * model_data without action
   */
  export type model_dataDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data
     */
    select?: model_dataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data
     */
    omit?: model_dataOmit<ExtArgs> | null
  }


  /**
   * Model model_data_archive
   */

  export type AggregateModel_data_archive = {
    _count: Model_data_archiveCountAggregateOutputType | null
    _min: Model_data_archiveMinAggregateOutputType | null
    _max: Model_data_archiveMaxAggregateOutputType | null
  }

  export type Model_data_archiveMinAggregateOutputType = {
    id: string | null
    country: string | null
    id_card: string | null
    phone: string | null
    name: string | null
    model_type: string | null
    data_value: string | null
    upload_time: Date | null
    archive_time: Date | null
    source: string | null
  }

  export type Model_data_archiveMaxAggregateOutputType = {
    id: string | null
    country: string | null
    id_card: string | null
    phone: string | null
    name: string | null
    model_type: string | null
    data_value: string | null
    upload_time: Date | null
    archive_time: Date | null
    source: string | null
  }

  export type Model_data_archiveCountAggregateOutputType = {
    id: number
    country: number
    id_card: number
    phone: number
    name: number
    model_type: number
    data_value: number
    upload_time: number
    archive_time: number
    source: number
    _all: number
  }


  export type Model_data_archiveMinAggregateInputType = {
    id?: true
    country?: true
    id_card?: true
    phone?: true
    name?: true
    model_type?: true
    data_value?: true
    upload_time?: true
    archive_time?: true
    source?: true
  }

  export type Model_data_archiveMaxAggregateInputType = {
    id?: true
    country?: true
    id_card?: true
    phone?: true
    name?: true
    model_type?: true
    data_value?: true
    upload_time?: true
    archive_time?: true
    source?: true
  }

  export type Model_data_archiveCountAggregateInputType = {
    id?: true
    country?: true
    id_card?: true
    phone?: true
    name?: true
    model_type?: true
    data_value?: true
    upload_time?: true
    archive_time?: true
    source?: true
    _all?: true
  }

  export type Model_data_archiveAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which model_data_archive to aggregate.
     */
    where?: model_data_archiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data_archives to fetch.
     */
    orderBy?: model_data_archiveOrderByWithRelationInput | model_data_archiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: model_data_archiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data_archives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data_archives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned model_data_archives
    **/
    _count?: true | Model_data_archiveCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Model_data_archiveMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Model_data_archiveMaxAggregateInputType
  }

  export type GetModel_data_archiveAggregateType<T extends Model_data_archiveAggregateArgs> = {
        [P in keyof T & keyof AggregateModel_data_archive]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateModel_data_archive[P]>
      : GetScalarType<T[P], AggregateModel_data_archive[P]>
  }




  export type model_data_archiveGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: model_data_archiveWhereInput
    orderBy?: model_data_archiveOrderByWithAggregationInput | model_data_archiveOrderByWithAggregationInput[]
    by: Model_data_archiveScalarFieldEnum[] | Model_data_archiveScalarFieldEnum
    having?: model_data_archiveScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Model_data_archiveCountAggregateInputType | true
    _min?: Model_data_archiveMinAggregateInputType
    _max?: Model_data_archiveMaxAggregateInputType
  }

  export type Model_data_archiveGroupByOutputType = {
    id: string
    country: string
    id_card: string
    phone: string
    name: string | null
    model_type: string
    data_value: string | null
    upload_time: Date
    archive_time: Date
    source: string | null
    _count: Model_data_archiveCountAggregateOutputType | null
    _min: Model_data_archiveMinAggregateOutputType | null
    _max: Model_data_archiveMaxAggregateOutputType | null
  }

  type GetModel_data_archiveGroupByPayload<T extends model_data_archiveGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Model_data_archiveGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Model_data_archiveGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Model_data_archiveGroupByOutputType[P]>
            : GetScalarType<T[P], Model_data_archiveGroupByOutputType[P]>
        }
      >
    >


  export type model_data_archiveSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    archive_time?: boolean
    source?: boolean
  }, ExtArgs["result"]["model_data_archive"]>

  export type model_data_archiveSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    archive_time?: boolean
    source?: boolean
  }, ExtArgs["result"]["model_data_archive"]>

  export type model_data_archiveSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    archive_time?: boolean
    source?: boolean
  }, ExtArgs["result"]["model_data_archive"]>

  export type model_data_archiveSelectScalar = {
    id?: boolean
    country?: boolean
    id_card?: boolean
    phone?: boolean
    name?: boolean
    model_type?: boolean
    data_value?: boolean
    upload_time?: boolean
    archive_time?: boolean
    source?: boolean
  }

  export type model_data_archiveOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "country" | "id_card" | "phone" | "name" | "model_type" | "data_value" | "upload_time" | "archive_time" | "source", ExtArgs["result"]["model_data_archive"]>

  export type $model_data_archivePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "model_data_archive"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      country: string
      id_card: string
      phone: string
      name: string | null
      model_type: string
      data_value: string | null
      upload_time: Date
      archive_time: Date
      source: string | null
    }, ExtArgs["result"]["model_data_archive"]>
    composites: {}
  }

  type model_data_archiveGetPayload<S extends boolean | null | undefined | model_data_archiveDefaultArgs> = $Result.GetResult<Prisma.$model_data_archivePayload, S>

  type model_data_archiveCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<model_data_archiveFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Model_data_archiveCountAggregateInputType | true
    }

  export interface model_data_archiveDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['model_data_archive'], meta: { name: 'model_data_archive' } }
    /**
     * Find zero or one Model_data_archive that matches the filter.
     * @param {model_data_archiveFindUniqueArgs} args - Arguments to find a Model_data_archive
     * @example
     * // Get one Model_data_archive
     * const model_data_archive = await prisma.model_data_archive.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends model_data_archiveFindUniqueArgs>(args: SelectSubset<T, model_data_archiveFindUniqueArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Model_data_archive that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {model_data_archiveFindUniqueOrThrowArgs} args - Arguments to find a Model_data_archive
     * @example
     * // Get one Model_data_archive
     * const model_data_archive = await prisma.model_data_archive.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends model_data_archiveFindUniqueOrThrowArgs>(args: SelectSubset<T, model_data_archiveFindUniqueOrThrowArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Model_data_archive that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_data_archiveFindFirstArgs} args - Arguments to find a Model_data_archive
     * @example
     * // Get one Model_data_archive
     * const model_data_archive = await prisma.model_data_archive.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends model_data_archiveFindFirstArgs>(args?: SelectSubset<T, model_data_archiveFindFirstArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Model_data_archive that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_data_archiveFindFirstOrThrowArgs} args - Arguments to find a Model_data_archive
     * @example
     * // Get one Model_data_archive
     * const model_data_archive = await prisma.model_data_archive.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends model_data_archiveFindFirstOrThrowArgs>(args?: SelectSubset<T, model_data_archiveFindFirstOrThrowArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Model_data_archives that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_data_archiveFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Model_data_archives
     * const model_data_archives = await prisma.model_data_archive.findMany()
     * 
     * // Get first 10 Model_data_archives
     * const model_data_archives = await prisma.model_data_archive.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const model_data_archiveWithIdOnly = await prisma.model_data_archive.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends model_data_archiveFindManyArgs>(args?: SelectSubset<T, model_data_archiveFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Model_data_archive.
     * @param {model_data_archiveCreateArgs} args - Arguments to create a Model_data_archive.
     * @example
     * // Create one Model_data_archive
     * const Model_data_archive = await prisma.model_data_archive.create({
     *   data: {
     *     // ... data to create a Model_data_archive
     *   }
     * })
     * 
     */
    create<T extends model_data_archiveCreateArgs>(args: SelectSubset<T, model_data_archiveCreateArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Model_data_archives.
     * @param {model_data_archiveCreateManyArgs} args - Arguments to create many Model_data_archives.
     * @example
     * // Create many Model_data_archives
     * const model_data_archive = await prisma.model_data_archive.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends model_data_archiveCreateManyArgs>(args?: SelectSubset<T, model_data_archiveCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Model_data_archives and returns the data saved in the database.
     * @param {model_data_archiveCreateManyAndReturnArgs} args - Arguments to create many Model_data_archives.
     * @example
     * // Create many Model_data_archives
     * const model_data_archive = await prisma.model_data_archive.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Model_data_archives and only return the `id`
     * const model_data_archiveWithIdOnly = await prisma.model_data_archive.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends model_data_archiveCreateManyAndReturnArgs>(args?: SelectSubset<T, model_data_archiveCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Model_data_archive.
     * @param {model_data_archiveDeleteArgs} args - Arguments to delete one Model_data_archive.
     * @example
     * // Delete one Model_data_archive
     * const Model_data_archive = await prisma.model_data_archive.delete({
     *   where: {
     *     // ... filter to delete one Model_data_archive
     *   }
     * })
     * 
     */
    delete<T extends model_data_archiveDeleteArgs>(args: SelectSubset<T, model_data_archiveDeleteArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Model_data_archive.
     * @param {model_data_archiveUpdateArgs} args - Arguments to update one Model_data_archive.
     * @example
     * // Update one Model_data_archive
     * const model_data_archive = await prisma.model_data_archive.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends model_data_archiveUpdateArgs>(args: SelectSubset<T, model_data_archiveUpdateArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Model_data_archives.
     * @param {model_data_archiveDeleteManyArgs} args - Arguments to filter Model_data_archives to delete.
     * @example
     * // Delete a few Model_data_archives
     * const { count } = await prisma.model_data_archive.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends model_data_archiveDeleteManyArgs>(args?: SelectSubset<T, model_data_archiveDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Model_data_archives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_data_archiveUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Model_data_archives
     * const model_data_archive = await prisma.model_data_archive.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends model_data_archiveUpdateManyArgs>(args: SelectSubset<T, model_data_archiveUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Model_data_archives and returns the data updated in the database.
     * @param {model_data_archiveUpdateManyAndReturnArgs} args - Arguments to update many Model_data_archives.
     * @example
     * // Update many Model_data_archives
     * const model_data_archive = await prisma.model_data_archive.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Model_data_archives and only return the `id`
     * const model_data_archiveWithIdOnly = await prisma.model_data_archive.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends model_data_archiveUpdateManyAndReturnArgs>(args: SelectSubset<T, model_data_archiveUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Model_data_archive.
     * @param {model_data_archiveUpsertArgs} args - Arguments to update or create a Model_data_archive.
     * @example
     * // Update or create a Model_data_archive
     * const model_data_archive = await prisma.model_data_archive.upsert({
     *   create: {
     *     // ... data to create a Model_data_archive
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Model_data_archive we want to update
     *   }
     * })
     */
    upsert<T extends model_data_archiveUpsertArgs>(args: SelectSubset<T, model_data_archiveUpsertArgs<ExtArgs>>): Prisma__model_data_archiveClient<$Result.GetResult<Prisma.$model_data_archivePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Model_data_archives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_data_archiveCountArgs} args - Arguments to filter Model_data_archives to count.
     * @example
     * // Count the number of Model_data_archives
     * const count = await prisma.model_data_archive.count({
     *   where: {
     *     // ... the filter for the Model_data_archives we want to count
     *   }
     * })
    **/
    count<T extends model_data_archiveCountArgs>(
      args?: Subset<T, model_data_archiveCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Model_data_archiveCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Model_data_archive.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Model_data_archiveAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Model_data_archiveAggregateArgs>(args: Subset<T, Model_data_archiveAggregateArgs>): Prisma.PrismaPromise<GetModel_data_archiveAggregateType<T>>

    /**
     * Group by Model_data_archive.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {model_data_archiveGroupByArgs} args - Group by arguments.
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
      T extends model_data_archiveGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: model_data_archiveGroupByArgs['orderBy'] }
        : { orderBy?: model_data_archiveGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, model_data_archiveGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetModel_data_archiveGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the model_data_archive model
   */
  readonly fields: model_data_archiveFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for model_data_archive.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__model_data_archiveClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the model_data_archive model
   */
  interface model_data_archiveFieldRefs {
    readonly id: FieldRef<"model_data_archive", 'String'>
    readonly country: FieldRef<"model_data_archive", 'String'>
    readonly id_card: FieldRef<"model_data_archive", 'String'>
    readonly phone: FieldRef<"model_data_archive", 'String'>
    readonly name: FieldRef<"model_data_archive", 'String'>
    readonly model_type: FieldRef<"model_data_archive", 'String'>
    readonly data_value: FieldRef<"model_data_archive", 'String'>
    readonly upload_time: FieldRef<"model_data_archive", 'DateTime'>
    readonly archive_time: FieldRef<"model_data_archive", 'DateTime'>
    readonly source: FieldRef<"model_data_archive", 'String'>
  }
    

  // Custom InputTypes
  /**
   * model_data_archive findUnique
   */
  export type model_data_archiveFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * Filter, which model_data_archive to fetch.
     */
    where: model_data_archiveWhereUniqueInput
  }

  /**
   * model_data_archive findUniqueOrThrow
   */
  export type model_data_archiveFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * Filter, which model_data_archive to fetch.
     */
    where: model_data_archiveWhereUniqueInput
  }

  /**
   * model_data_archive findFirst
   */
  export type model_data_archiveFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * Filter, which model_data_archive to fetch.
     */
    where?: model_data_archiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data_archives to fetch.
     */
    orderBy?: model_data_archiveOrderByWithRelationInput | model_data_archiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for model_data_archives.
     */
    cursor?: model_data_archiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data_archives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data_archives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of model_data_archives.
     */
    distinct?: Model_data_archiveScalarFieldEnum | Model_data_archiveScalarFieldEnum[]
  }

  /**
   * model_data_archive findFirstOrThrow
   */
  export type model_data_archiveFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * Filter, which model_data_archive to fetch.
     */
    where?: model_data_archiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data_archives to fetch.
     */
    orderBy?: model_data_archiveOrderByWithRelationInput | model_data_archiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for model_data_archives.
     */
    cursor?: model_data_archiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data_archives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data_archives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of model_data_archives.
     */
    distinct?: Model_data_archiveScalarFieldEnum | Model_data_archiveScalarFieldEnum[]
  }

  /**
   * model_data_archive findMany
   */
  export type model_data_archiveFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * Filter, which model_data_archives to fetch.
     */
    where?: model_data_archiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of model_data_archives to fetch.
     */
    orderBy?: model_data_archiveOrderByWithRelationInput | model_data_archiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing model_data_archives.
     */
    cursor?: model_data_archiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` model_data_archives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` model_data_archives.
     */
    skip?: number
    distinct?: Model_data_archiveScalarFieldEnum | Model_data_archiveScalarFieldEnum[]
  }

  /**
   * model_data_archive create
   */
  export type model_data_archiveCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * The data needed to create a model_data_archive.
     */
    data: XOR<model_data_archiveCreateInput, model_data_archiveUncheckedCreateInput>
  }

  /**
   * model_data_archive createMany
   */
  export type model_data_archiveCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many model_data_archives.
     */
    data: model_data_archiveCreateManyInput | model_data_archiveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * model_data_archive createManyAndReturn
   */
  export type model_data_archiveCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * The data used to create many model_data_archives.
     */
    data: model_data_archiveCreateManyInput | model_data_archiveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * model_data_archive update
   */
  export type model_data_archiveUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * The data needed to update a model_data_archive.
     */
    data: XOR<model_data_archiveUpdateInput, model_data_archiveUncheckedUpdateInput>
    /**
     * Choose, which model_data_archive to update.
     */
    where: model_data_archiveWhereUniqueInput
  }

  /**
   * model_data_archive updateMany
   */
  export type model_data_archiveUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update model_data_archives.
     */
    data: XOR<model_data_archiveUpdateManyMutationInput, model_data_archiveUncheckedUpdateManyInput>
    /**
     * Filter which model_data_archives to update
     */
    where?: model_data_archiveWhereInput
    /**
     * Limit how many model_data_archives to update.
     */
    limit?: number
  }

  /**
   * model_data_archive updateManyAndReturn
   */
  export type model_data_archiveUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * The data used to update model_data_archives.
     */
    data: XOR<model_data_archiveUpdateManyMutationInput, model_data_archiveUncheckedUpdateManyInput>
    /**
     * Filter which model_data_archives to update
     */
    where?: model_data_archiveWhereInput
    /**
     * Limit how many model_data_archives to update.
     */
    limit?: number
  }

  /**
   * model_data_archive upsert
   */
  export type model_data_archiveUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * The filter to search for the model_data_archive to update in case it exists.
     */
    where: model_data_archiveWhereUniqueInput
    /**
     * In case the model_data_archive found by the `where` argument doesn't exist, create a new model_data_archive with this data.
     */
    create: XOR<model_data_archiveCreateInput, model_data_archiveUncheckedCreateInput>
    /**
     * In case the model_data_archive was found with the provided `where` argument, update it with this data.
     */
    update: XOR<model_data_archiveUpdateInput, model_data_archiveUncheckedUpdateInput>
  }

  /**
   * model_data_archive delete
   */
  export type model_data_archiveDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
    /**
     * Filter which model_data_archive to delete.
     */
    where: model_data_archiveWhereUniqueInput
  }

  /**
   * model_data_archive deleteMany
   */
  export type model_data_archiveDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which model_data_archives to delete
     */
    where?: model_data_archiveWhereInput
    /**
     * Limit how many model_data_archives to delete.
     */
    limit?: number
  }

  /**
   * model_data_archive without action
   */
  export type model_data_archiveDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the model_data_archive
     */
    select?: model_data_archiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the model_data_archive
     */
    omit?: model_data_archiveOmit<ExtArgs> | null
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


  export const Model_dataScalarFieldEnum: {
    id: 'id',
    country: 'country',
    id_card: 'id_card',
    phone: 'phone',
    name: 'name',
    model_type: 'model_type',
    data_value: 'data_value',
    upload_time: 'upload_time',
    source: 'source'
  };

  export type Model_dataScalarFieldEnum = (typeof Model_dataScalarFieldEnum)[keyof typeof Model_dataScalarFieldEnum]


  export const Model_data_archiveScalarFieldEnum: {
    id: 'id',
    country: 'country',
    id_card: 'id_card',
    phone: 'phone',
    name: 'name',
    model_type: 'model_type',
    data_value: 'data_value',
    upload_time: 'upload_time',
    archive_time: 'archive_time',
    source: 'source'
  };

  export type Model_data_archiveScalarFieldEnum = (typeof Model_data_archiveScalarFieldEnum)[keyof typeof Model_data_archiveScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type model_dataWhereInput = {
    AND?: model_dataWhereInput | model_dataWhereInput[]
    OR?: model_dataWhereInput[]
    NOT?: model_dataWhereInput | model_dataWhereInput[]
    id?: StringFilter<"model_data"> | string
    country?: StringFilter<"model_data"> | string
    id_card?: StringFilter<"model_data"> | string
    phone?: StringNullableFilter<"model_data"> | string | null
    name?: StringNullableFilter<"model_data"> | string | null
    model_type?: StringFilter<"model_data"> | string
    data_value?: StringNullableFilter<"model_data"> | string | null
    upload_time?: DateTimeFilter<"model_data"> | Date | string
    source?: StringNullableFilter<"model_data"> | string | null
  }

  export type model_dataOrderByWithRelationInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    model_type?: SortOrder
    data_value?: SortOrderInput | SortOrder
    upload_time?: SortOrder
    source?: SortOrderInput | SortOrder
  }

  export type model_dataWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    idx_model_data_unique_country_card_type?: model_dataIdx_model_data_unique_country_card_typeCompoundUniqueInput
    AND?: model_dataWhereInput | model_dataWhereInput[]
    OR?: model_dataWhereInput[]
    NOT?: model_dataWhereInput | model_dataWhereInput[]
    country?: StringFilter<"model_data"> | string
    id_card?: StringFilter<"model_data"> | string
    phone?: StringNullableFilter<"model_data"> | string | null
    name?: StringNullableFilter<"model_data"> | string | null
    model_type?: StringFilter<"model_data"> | string
    data_value?: StringNullableFilter<"model_data"> | string | null
    upload_time?: DateTimeFilter<"model_data"> | Date | string
    source?: StringNullableFilter<"model_data"> | string | null
  }, "id" | "idx_model_data_unique_country_card_type">

  export type model_dataOrderByWithAggregationInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    model_type?: SortOrder
    data_value?: SortOrderInput | SortOrder
    upload_time?: SortOrder
    source?: SortOrderInput | SortOrder
    _count?: model_dataCountOrderByAggregateInput
    _max?: model_dataMaxOrderByAggregateInput
    _min?: model_dataMinOrderByAggregateInput
  }

  export type model_dataScalarWhereWithAggregatesInput = {
    AND?: model_dataScalarWhereWithAggregatesInput | model_dataScalarWhereWithAggregatesInput[]
    OR?: model_dataScalarWhereWithAggregatesInput[]
    NOT?: model_dataScalarWhereWithAggregatesInput | model_dataScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"model_data"> | string
    country?: StringWithAggregatesFilter<"model_data"> | string
    id_card?: StringWithAggregatesFilter<"model_data"> | string
    phone?: StringNullableWithAggregatesFilter<"model_data"> | string | null
    name?: StringNullableWithAggregatesFilter<"model_data"> | string | null
    model_type?: StringWithAggregatesFilter<"model_data"> | string
    data_value?: StringNullableWithAggregatesFilter<"model_data"> | string | null
    upload_time?: DateTimeWithAggregatesFilter<"model_data"> | Date | string
    source?: StringNullableWithAggregatesFilter<"model_data"> | string | null
  }

  export type model_data_archiveWhereInput = {
    AND?: model_data_archiveWhereInput | model_data_archiveWhereInput[]
    OR?: model_data_archiveWhereInput[]
    NOT?: model_data_archiveWhereInput | model_data_archiveWhereInput[]
    id?: StringFilter<"model_data_archive"> | string
    country?: StringFilter<"model_data_archive"> | string
    id_card?: StringFilter<"model_data_archive"> | string
    phone?: StringFilter<"model_data_archive"> | string
    name?: StringNullableFilter<"model_data_archive"> | string | null
    model_type?: StringFilter<"model_data_archive"> | string
    data_value?: StringNullableFilter<"model_data_archive"> | string | null
    upload_time?: DateTimeFilter<"model_data_archive"> | Date | string
    archive_time?: DateTimeFilter<"model_data_archive"> | Date | string
    source?: StringNullableFilter<"model_data_archive"> | string | null
  }

  export type model_data_archiveOrderByWithRelationInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrderInput | SortOrder
    model_type?: SortOrder
    data_value?: SortOrderInput | SortOrder
    upload_time?: SortOrder
    archive_time?: SortOrder
    source?: SortOrderInput | SortOrder
  }

  export type model_data_archiveWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: model_data_archiveWhereInput | model_data_archiveWhereInput[]
    OR?: model_data_archiveWhereInput[]
    NOT?: model_data_archiveWhereInput | model_data_archiveWhereInput[]
    country?: StringFilter<"model_data_archive"> | string
    id_card?: StringFilter<"model_data_archive"> | string
    phone?: StringFilter<"model_data_archive"> | string
    name?: StringNullableFilter<"model_data_archive"> | string | null
    model_type?: StringFilter<"model_data_archive"> | string
    data_value?: StringNullableFilter<"model_data_archive"> | string | null
    upload_time?: DateTimeFilter<"model_data_archive"> | Date | string
    archive_time?: DateTimeFilter<"model_data_archive"> | Date | string
    source?: StringNullableFilter<"model_data_archive"> | string | null
  }, "id">

  export type model_data_archiveOrderByWithAggregationInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrderInput | SortOrder
    model_type?: SortOrder
    data_value?: SortOrderInput | SortOrder
    upload_time?: SortOrder
    archive_time?: SortOrder
    source?: SortOrderInput | SortOrder
    _count?: model_data_archiveCountOrderByAggregateInput
    _max?: model_data_archiveMaxOrderByAggregateInput
    _min?: model_data_archiveMinOrderByAggregateInput
  }

  export type model_data_archiveScalarWhereWithAggregatesInput = {
    AND?: model_data_archiveScalarWhereWithAggregatesInput | model_data_archiveScalarWhereWithAggregatesInput[]
    OR?: model_data_archiveScalarWhereWithAggregatesInput[]
    NOT?: model_data_archiveScalarWhereWithAggregatesInput | model_data_archiveScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"model_data_archive"> | string
    country?: StringWithAggregatesFilter<"model_data_archive"> | string
    id_card?: StringWithAggregatesFilter<"model_data_archive"> | string
    phone?: StringWithAggregatesFilter<"model_data_archive"> | string
    name?: StringNullableWithAggregatesFilter<"model_data_archive"> | string | null
    model_type?: StringWithAggregatesFilter<"model_data_archive"> | string
    data_value?: StringNullableWithAggregatesFilter<"model_data_archive"> | string | null
    upload_time?: DateTimeWithAggregatesFilter<"model_data_archive"> | Date | string
    archive_time?: DateTimeWithAggregatesFilter<"model_data_archive"> | Date | string
    source?: StringNullableWithAggregatesFilter<"model_data_archive"> | string | null
  }

  export type model_dataCreateInput = {
    id: string
    country: string
    id_card: string
    phone?: string | null
    name?: string | null
    model_type: string
    data_value?: string | null
    upload_time: Date | string
    source?: string | null
  }

  export type model_dataUncheckedCreateInput = {
    id: string
    country: string
    id_card: string
    phone?: string | null
    name?: string | null
    model_type: string
    data_value?: string | null
    upload_time: Date | string
    source?: string | null
  }

  export type model_dataUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_dataUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_dataCreateManyInput = {
    id: string
    country: string
    id_card: string
    phone?: string | null
    name?: string | null
    model_type: string
    data_value?: string | null
    upload_time: Date | string
    source?: string | null
  }

  export type model_dataUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_dataUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_data_archiveCreateInput = {
    id: string
    country: string
    id_card: string
    phone: string
    name?: string | null
    model_type: string
    data_value?: string | null
    upload_time: Date | string
    archive_time: Date | string
    source?: string | null
  }

  export type model_data_archiveUncheckedCreateInput = {
    id: string
    country: string
    id_card: string
    phone: string
    name?: string | null
    model_type: string
    data_value?: string | null
    upload_time: Date | string
    archive_time: Date | string
    source?: string | null
  }

  export type model_data_archiveUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_data_archiveUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_data_archiveCreateManyInput = {
    id: string
    country: string
    id_card: string
    phone: string
    name?: string | null
    model_type: string
    data_value?: string | null
    upload_time: Date | string
    archive_time: Date | string
    source?: string | null
  }

  export type model_data_archiveUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type model_data_archiveUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    id_card?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    model_type?: StringFieldUpdateOperationsInput | string
    data_value?: NullableStringFieldUpdateOperationsInput | string | null
    upload_time?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_time?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type model_dataIdx_model_data_unique_country_card_typeCompoundUniqueInput = {
    country: string
    id_card: string
    model_type: string
  }

  export type model_dataCountOrderByAggregateInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrder
    model_type?: SortOrder
    data_value?: SortOrder
    upload_time?: SortOrder
    source?: SortOrder
  }

  export type model_dataMaxOrderByAggregateInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrder
    model_type?: SortOrder
    data_value?: SortOrder
    upload_time?: SortOrder
    source?: SortOrder
  }

  export type model_dataMinOrderByAggregateInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrder
    model_type?: SortOrder
    data_value?: SortOrder
    upload_time?: SortOrder
    source?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type model_data_archiveCountOrderByAggregateInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrder
    model_type?: SortOrder
    data_value?: SortOrder
    upload_time?: SortOrder
    archive_time?: SortOrder
    source?: SortOrder
  }

  export type model_data_archiveMaxOrderByAggregateInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrder
    model_type?: SortOrder
    data_value?: SortOrder
    upload_time?: SortOrder
    archive_time?: SortOrder
    source?: SortOrder
  }

  export type model_data_archiveMinOrderByAggregateInput = {
    id?: SortOrder
    country?: SortOrder
    id_card?: SortOrder
    phone?: SortOrder
    name?: SortOrder
    model_type?: SortOrder
    data_value?: SortOrder
    upload_time?: SortOrder
    archive_time?: SortOrder
    source?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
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

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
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
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }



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