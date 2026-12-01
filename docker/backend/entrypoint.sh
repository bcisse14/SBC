#!/bin/sh
set -eu

mkdir -p /var/www/backend/var/share
chown -R www-data:www-data /var/www/backend/var/share
chmod -R ug+rwX /var/www/backend/var/share

exec runuser -u www-data -- "$@"
