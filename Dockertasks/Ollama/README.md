# 1. Подготовка

Очистка контейнеров 

```shell
docker ps -a
docker stop $(docker ps -q)
docker container prune
docker ps -a
```

![Очистка](/Dockertasks/img/Screenshot_13.png)

### Вариант 1. Ollama+phi4

Получить ollama:
```shell
docker run -d -v ollama_data:/root/.ollama -p 11434:11434 --name ollama ollama/ollama
```
![Запуск](/Dockertasks/img/Screenshot_56.png)

Запустите эту нейросеть и задайте ей вопрос: "Что ты можешь?"
```shell
docker exec -it ollama ollama run phi4
```
выйти из командного режима нейросети:
```shell
/exit
```
и
```shell
/bye
```

[Если у вас нет ВПН, скачайте модель вручную](https://huggingface.co/bartowski/microsoft_Phi-4-mini-instruct-GGUF/blob/main/microsoft_Phi-4-mini-instruct-Q4_K_M.gguf)

Скопируйте скачанный файл в папку `/tmp` внутри контейнера `ollama`:
```shell
# Если файл в ~/Downloads (английская версия):
docker cp ~/Downloads/microsoft_Phi-4-mini-instruct-Q4_K_M.gguf ollama:/tmp/light-model.gguf
```
```shell
# ИЛИ если файл в ~/Загрузки (русская версия):
docker cp ~/Загрузки/microsoft_Phi-4-mini-instruct-Q4_K_M.gguf ollama:/tmp/light-model.gguf
```
⚠️ *Замените имя файла на то, которое вы фактически скачали.*

Войдите в контейнер:
```shell
docker exec -it ollama /bin/bash
```
Создайте файл Modelfile:
```shell
cat > /tmp/Modelfile << 'EOF'
FROM /tmp/light-model.gguf

SYSTEM """You are Phi-4-mini, a helpful AI assistant."""

PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER num_ctx 16384

TEMPLATE """<|system|>
{{ .System }}<|end|>
<|user|>
{{ .Prompt }}<|end|>
<|assistant|>
{{ .Response }}<|end|>"""
EOF
```
Создайте модель в Ollama:
```shell
ollama create phi4-mini-custom -f /tmp/Modelfile
```
Проверка доступных моделей:
```shell
docker exec -it ollama ollama list
```
Запустите модель
```shell
docker exec -it ollama ollama run phi4-mini-custom
```
Появится чат диалога с нейросетью, в котором вы зададите вопрос:
```text
What can you do?
```
или по-русски:
```
Ты умеешь по-русски?
```
выйти из диалога:
```shell
/exit
```
и
```shell
/bye
```

---