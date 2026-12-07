FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt \
    && groupadd -g 1000 app && useradd -u 1000 -g app -M app
COPY app ./app
LABEL io.hass.name="AD5X Local" io.hass.type="addon" io.hass.version="0.1.61" io.hass.arch="amd64|aarch64"
EXPOSE 8090
ENTRYPOINT ["python", "-m", "app"]
