# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### 2. Создание проекта

1. Создайте **Python** скрипт в папке `my_python_script`

создать каталог и перейти в него:
```shell
mkdir my_python_script && cd my_python_script
```
создать скрипт:
```shell
echo "print('Hello from Python in Docker')" > script.py
```
2. Запустите скрипт в контейнере с **Python**

```shell
docker run --rm -v "$(pwd)":/app python:alpine python /app/script.py
```
![Cоздание](/Dockertasks/img/Screenshot_65.png)

3. Интерактивный **Python** (опционально) - можете повыполенять операторы Python в CLI
```shell
docker run -it --rm python:alpine python
```
![Cоздание](/Dockertasks/img/Screenshot_66.png)

выйти из контейнера по `exit`