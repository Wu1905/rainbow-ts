CREATE TABLE "public"."model_data_archive" (
  "id" varchar(32) COLLATE "pg_catalog"."default" NOT NULL,
  "country" varchar(100) COLLATE "pg_catalog"."default" NOT NULL,
  "id_card" varchar(50) COLLATE "pg_catalog"."default" NOT NULL,
  "phone" varchar(20) COLLATE "pg_catalog"."default" NOT NULL,
  "name" varchar(100) COLLATE "pg_catalog"."default",
  "model_type" varchar(20) COLLATE "pg_catalog"."default" NOT NULL,
  "data_value" varchar(100) COLLATE "pg_catalog"."default",
  "upload_time" timestamp(6) NOT NULL,
  "archive_time" timestamp(6) NOT NULL,
  "source" varchar(32) COLLATE "pg_catalog"."default",
  CONSTRAINT "model_data_archive_pkey" PRIMARY KEY ("id")
)
;

CREATE INDEX "idx_model_archive_query" ON "public"."model_data_archive" USING btree (
  "model_type" COLLATE "pg_catalog"."default" "pg_catalog"."text_ops" ASC NULLS LAST,
  "country" COLLATE "pg_catalog"."default" "pg_catalog"."text_ops" ASC NULLS LAST,
  "id_card" COLLATE "pg_catalog"."default" "pg_catalog"."text_ops" ASC NULLS LAST,
  "phone" COLLATE "pg_catalog"."default" "pg_catalog"."text_ops" ASC NULLS LAST
);

CREATE INDEX "idx_model_archive_time" ON "public"."model_data_archive" USING btree (
  "archive_time" "pg_catalog"."timestamp_ops" ASC NULLS LAST
);