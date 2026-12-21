## Dockerfile. Hello-world


В каталоге для Docker-проектов создайте структуру проекта командой Bash:
```shell
mkdir -p hello-world && touch hello-world/Dockerfile && cd hello-world
```

![Создание](/DokerFile/img/Screenshot_1.png)

Содержимое файла `Dockerfile`
```dockerfile
# Используем минимальный базовый образ Alpine Linux
FROM alpine:latest
# Команда, которая выполнится при запуске контейнера
CMD ["echo", "Привет, Docker! 🐳"]
```

В командной строке, находясь в папке `hello-world`, выполнить:
```shell
docker build -t hello-world .
```
> Флаг `-t` задает имя образа


![Создание](/DokerFile/img/Screenshot_2.png)

Создание и запуск контейнера:
```shell
docker run --rm hello-world
```

![Создание](/DokerFile/img/Screenshot_3.png)