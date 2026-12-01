FROM php:8.4-fpm

RUN apt-get update \
    && apt-get install -y --no-install-recommends git unzip libzip-dev libmagickwand-dev libpq-dev \
    && pecl install imagick \
    && docker-php-ext-enable imagick \
    && docker-php-ext-install opcache pdo_pgsql zip \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/backend
ENV COMPOSER_ALLOW_SUPERUSER=1
COPY backend/composer.json backend/composer.lock ./
RUN composer install --no-interaction --prefer-dist --no-progress --no-scripts

COPY docker/backend/uploads.ini /usr/local/etc/php/conf.d/uploads.ini
COPY docker/backend/entrypoint.sh /usr/local/bin/backend-entrypoint
COPY backend/ ./
RUN touch .env

RUN composer dump-autoload --classmap-authoritative \
    && test -f vendor/autoload_runtime.php

RUN mkdir -p var/cache var/log var/share \
    && chown -R www-data:www-data var \
    && chmod -R ug+rwX var \
    && chmod +x /usr/local/bin/backend-entrypoint

ENTRYPOINT ["/usr/local/bin/backend-entrypoint"]
CMD ["php-fpm", "-F"]
