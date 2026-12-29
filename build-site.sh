#!/usr/bin/env bash
set -euo pipefail

repo_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
blog_dir="$repo_root/external/myblog"
tutorial_dir="$repo_root/external/ai-architecture-system"
publish_dir="$repo_root/public"

git -C "$repo_root" submodule update --init --recursive

for required in \
  "$blog_dir/config.yml" \
  "$tutorial_dir/tools/build_site.py" \
  "$tutorial_dir/docs/index.html"; do
  if [[ ! -f "$required" ]]; then
    echo "build-site: required file not found: $required" >&2
    exit 1
  fi
done

python3 "$tutorial_dir/tools/build_site.py"

if [[ -n "$(git -C "$tutorial_dir" status --porcelain --untracked-files=all -- docs)" ]]; then
  echo "build-site: tutorial docs differ from the pinned commit; commit them there first" >&2
  exit 1
fi

stage_dir=$(mktemp -d "$repo_root/.site-build.XXXXXX")
cleanup() {
  if [[ "$stage_dir" == "$repo_root"/.site-build.* ]]; then
    rm -rf -- "$stage_dir"
  fi
}
trap cleanup EXIT

hugo \
  --source "$blog_dir" \
  --destination "$stage_dir" \
  --buildDrafts \
  --gc

tutorial_target="$stage_dir/blogs/ai-architecture-system"
mkdir -p "$tutorial_target/docs"
rsync -a --delete "$tutorial_dir/docs/" "$tutorial_target/docs/"

for forbidden in .git README.md tools; do
  if [[ -e "$tutorial_target/$forbidden" ]]; then
    echo "build-site: source-only path leaked into publication: $forbidden" >&2
    exit 1
  fi
done

# The Blog index points directly at these pages. Check before rsync --delete.
for page in ai-architecture-system ai-architecture-system/docs ai-datacenter-survey modern-quantization-methods-in-llm tool-tutorial; do
  if [[ ! -s "$stage_dir/blogs/$page/index.html" ]]; then
    echo "build-site: missing blogs/$page/index.html, leaving public/ untouched" >&2
    exit 1
  fi
done

# The generated blog, chart and tutorial each use their own page template.
python3 "$repo_root/scripts/public_footers.py" "$stage_dir"
python3 "$repo_root/scripts/translate_legacy_posts.py" "$stage_dir"
python3 "$repo_root/scripts/localize_chart.py" "$stage_dir"
python3 "$repo_root/scripts/localize_tutorial.py" "$stage_dir"
python3 "$repo_root/scripts/site_icons.py" --stage "$stage_dir"

if [[ "$publish_dir" != "$repo_root/public" ]]; then
  echo "build-site: refusing unexpected publication path: $publish_dir" >&2
  exit 1
fi

mkdir -p "$publish_dir"
rsync -a --delete "$stage_dir/" "$publish_dir/"

echo "Published site to $publish_dir"
