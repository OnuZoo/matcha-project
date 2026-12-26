FROM python:3.14-slim

ENV PYTHONUNBUFFERED=1 \
    UV_NO_SYNC=1 \
    UV_PYTHON_DOWNLOADS=never \
    UV_CACHE_DIR=/tmp/uv-cache \
    PATH="/app/.venv/bin:$PATH"

WORKDIR /app
RUN pip install --no-cache-dir uv

# dependensi dulu supaya layer ini di-cache
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev && rm -rf /tmp/uv-cache

COPY . .
RUN SECRET_KEY=hanya-untuk-build python manage.py collectstatic --noinput

# user non-root; hanya media yang perlu bisa ditulis
RUN useradd --create-home app && mkdir -p media && chown app:app media
USER app

EXPOSE 8000
CMD ["sh", "-c", "python manage.py migrate --noinput && exec gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000}"]