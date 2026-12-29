-- ============================================================================
-- Brandora AI — MySQL 8.0 Initial Schema (utf8mb4 for full Bangla & Emoji support)
-- Tables: users, password_reset_tokens, brands, products, campaigns
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  preferences JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  token_hash CHAR(64) NOT NULL,
  expires_at DATETIME NOT NULL,
  used_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_reset_token_hash (token_hash),
  KEY idx_reset_user_id (user_id),
  CONSTRAINT fk_reset_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS brands (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  brand_name VARCHAR(160) NOT NULL,
  description TEXT NULL,
  category VARCHAR(120) NULL,
  website VARCHAR(500) NULL,
  logo_url LONGTEXT NULL,
  target_audience TEXT NULL,
  brand_tone VARCHAR(60) NOT NULL DEFAULT 'Friendly',
  brand_personality TEXT NULL,
  preferred_language VARCHAR(60) NOT NULL DEFAULT 'English',
  preferred_platforms JSON NULL,
  brand_colors JSON NULL,
  business_location VARCHAR(160) NULL,
  cta_style VARCHAR(300) NULL,
  additional_instructions TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_brands_user_created (user_id, created_at DESC),
  CONSTRAINT fk_brands_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  brand_id CHAR(36) NULL,
  product_name VARCHAR(200) NOT NULL,
  category VARCHAR(120) NULL,
  description TEXT NULL,
  price DECIMAL(12, 2) NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'BDT',
  target_audience VARCHAR(400) NULL,
  key_features JSON NULL,
  image_url LONGTEXT NULL,
  product_url VARCHAR(500) NULL,
  additional_information TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_user_created (user_id, created_at DESC),
  KEY idx_products_user_category (user_id, category),
  KEY idx_products_brand_id (brand_id),
  CONSTRAINT fk_products_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_products_brand
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS campaigns (
  id CHAR(36) NOT NULL,
  user_id CHAR(36) NOT NULL,
  brand_id CHAR(36) NULL,
  product_id CHAR(36) NULL,
  campaign_name VARCHAR(200) NOT NULL,
  campaign_objective VARCHAR(80) NOT NULL,
  platform VARCHAR(60) NOT NULL,
  language VARCHAR(60) NOT NULL DEFAULT 'English',
  brand_tone VARCHAR(60) NOT NULL DEFAULT 'Friendly',
  target_audience VARCHAR(400) NULL,
  campaign_settings JSON NULL,
  product_analysis JSON NULL,
  generated_content JSON NOT NULL,
  status ENUM('draft', 'saved', 'archived') NOT NULL DEFAULT 'saved',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_campaigns_user_created (user_id, created_at DESC),
  KEY idx_campaigns_user_platform (user_id, platform),
  KEY idx_campaigns_product_id (product_id),
  CONSTRAINT fk_campaigns_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_campaigns_brand
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL,
  CONSTRAINT fk_campaigns_product
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
