#!/usr/bin/env bash
# Генерация картинок через Gemini (OpenAI-совместимый эндпоинт).
# В облачной сессии Claude Code ключ НЕ нужен: прокси окружения сам подставляет
# сетевой секрет "Gemini API key" для generativelanguage.googleapis.com.
# Локально (на своём компьютере) задайте: export GEMINI_KEY=<ключ из aistudio.google.com/apikey>
#
# Использование:  source gen.sh;  g <имя> "<промпт>" <размер>
#   размеры: 1024x1024 (разрезы), 1024x768 (пары до/после), 1792x784 (hero, вернётся ~1584x672)
# Параллельно:    g a1 "$A" 1024x1024 & g a2 "$A" 1024x1024 & wait
# Ошибка 402 = кончились кредиты: https://aistudio.google.com/billing -> пополнить.
# Повтор после пополнения:  for f in *.req.json; do n=${f%.req.json}; [ -s $n.jpg ] || g_retry $n & done; wait
AUTH="${GEMINI_KEY:-proxy-injected}"
g(){ jq -n --arg p "$2" --arg s "$3" '{model:"gemini-3-pro-image-preview",prompt:$p,n:1,response_format:"b64_json",size:$s}' > $1.req.json
  curl -s --max-time 300 https://generativelanguage.googleapis.com/v1beta/openai/images/generations \
    -H "Authorization: Bearer $AUTH" -H 'Content-Type: application/json' -d @$1.req.json > $1.resp.json
  jq -r '.data[0].b64_json // empty' $1.resp.json | base64 -d > $1.jpg
  [ -s $1.jpg ] || { echo "FAIL $1: $(jq -c '.error // .' $1.resp.json | cut -c1-200)"; }; }
g_retry(){ curl -s --max-time 300 https://generativelanguage.googleapis.com/v1beta/openai/images/generations \
    -H "Authorization: Bearer $AUTH" -H 'Content-Type: application/json' -d @$1.req.json > $1.resp.json
  jq -r '.data[0].b64_json // empty' $1.resp.json | base64 -d > $1.jpg; }
