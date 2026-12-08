#!/bin/sh
# Publish the last pushed commit to preferredcustomsohio.com.
# Same script as chamomile.studio; only SITE differs.
set -e
SERVER="opera-vps"                      # SSH key login (see ~/.ssh/config)
SITE="/var/www/preferredcustomsohio.com"

cd "$(dirname "$0")"
# Only publish what is committed and pushed, so GitHub and the live site always match.
if [ -n "$(git status --porcelain)" ]; then echo "Commit your changes first."; exit 1; fi
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then echo "Run git push (or git pull) first."; exit 1; fi
ssh "$SERVER" "mkdir -p ~/backups && tar czf ~/backups/preferredcustomsohio.com-$(date +%F-%H%M).tgz -C /var/www preferredcustomsohio.com"
rm -rf /tmp/site-release && mkdir /tmp/site-release
git archive HEAD | tar -x -C /tmp/site-release
rsync -av --exclude='*.md' --exclude='*.sh' --exclude='docs/' --exclude='scripts/' \
  --exclude='_config.yml' --exclude='.git*' /tmp/site-release/ "$SERVER":"$SITE"/
echo "Done. Check https://preferredcustomsohio.com"
