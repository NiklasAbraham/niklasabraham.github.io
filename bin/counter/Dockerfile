FROM python:3.12-slim
RUN pip install --no-cache-dir maxminddb==2.* tzdata
COPY counter.py countries.json /app/
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
CMD ["python", "/app/counter.py"]
