#!/usr/bin/env bash
# Corre `ruff check` sobre los bloques {python} de uno o más .qmd.
# Reemplaza el resto de las líneas (y los magics) por líneas vacías, para que
# los números de línea que informa Ruff coincidan con los del .qmd.
#
# Uso: ./lint_qmd.sh posts/<slug>/<slug>.qmd [...]
set -o pipefail

if [ $# -eq 0 ]; then
  echo "Uso: $0 archivo.qmd [...]" >&2
  exit 2
fi

status=0
for f in "$@"; do
  if [ ! -f "$f" ]; then
    echo "No existe: $f" >&2
    status=1
    continue
  fi
  echo "$f"
  awk '
    /^```\{python/ { on = 1; print ""; next }
    /^```/         { on = 0 }
    { print (on && $0 !~ /^[%!]/) ? $0 : "" }
  ' "$f" | uvx ruff check --output-format concise --stdin-filename "$f.py" - || status=1
done
exit $status
