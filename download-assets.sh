#!/usr/bin/env bash
# Downloads the design's SVG assets from Figma into src/assets.
# Run from the project root:  bash download-assets.sh
#
# These Figma asset links expire after about 7 days. If a download fails,
# ask Claude to re-pull the design and give you a fresh script.
set -u

mkdir -p src/assets
failed=0

dl() {
  if curl -fsSL -o "src/assets/$1.svg" "$2"; then
    echo "ok      $1.svg"
  else
    echo "FAILED  $1.svg"
    failed=1
  fi
}

dl logo-dot          "https://www.figma.com/api/mcp/asset/93a98157-8065-49c3-a595-bff8c126a8a8.svg"
dl blob-1            "https://www.figma.com/api/mcp/asset/8bd3baf5-703e-468b-9fd1-5612307d52c8.svg"
dl blob-2            "https://www.figma.com/api/mcp/asset/f5a7adf9-a35a-4a38-8d5d-7956f3f041d6.svg"
dl blob-3            "https://www.figma.com/api/mcp/asset/adc12969-6501-4098-8fb2-7ea9d77fcf04.svg"
dl role-dot          "https://www.figma.com/api/mcp/asset/4229aa14-a0fa-4726-b6d8-647ef588d221.svg"
dl cta-circle-outer  "https://www.figma.com/api/mcp/asset/aae1b0f7-cb28-4dde-804a-4d3073b515b0.svg"
dl spotlight-blob    "https://www.figma.com/api/mcp/asset/a05afbd3-b2e9-4c9f-bc05-d529f77fb51b.svg"
dl cta-circle-inner  "https://www.figma.com/api/mcp/asset/9154d530-a1cd-47b9-9d18-d5e73d17b843.svg"
dl arrow-cta         "https://www.figma.com/api/mcp/asset/be45166f-6803-41c8-9a01-71c8406ed901.svg"
dl skill-dot         "https://www.figma.com/api/mcp/asset/2eb60e25-958a-4b4a-9e39-0a26a9113445.svg"
dl quiz-icon         "https://www.figma.com/api/mcp/asset/afb0dd30-20d3-4820-babe-7692a71f69dc.svg"
dl radio             "https://www.figma.com/api/mcp/asset/ee883eaa-ede5-46cb-af19-205ddc308f06.svg"
dl email             "https://www.figma.com/api/mcp/asset/ab00ceec-7866-4405-8fc5-4df572831e5b.svg"
dl arrow-next        "https://www.figma.com/api/mcp/asset/a7239164-6cee-4574-8ee8-d5534d5fa77e.svg"

if [ "$failed" -eq 0 ]; then
  echo "All 14 assets downloaded to src/assets."
else
  echo "Some downloads failed. The links may have expired."
  exit 1
fi
