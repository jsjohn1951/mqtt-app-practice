NAME=PREP

DEV_COMPOSE=./docker-compose.yml

DOCKER_CMD_DEV = docker compose -f $(DEV_COMPOSE)

FLAGS= -d --build 

all: $(NAME)

$(NAME) : up


up :
	mkdir -p database mqtt5/data mqtt5/log
	$(DOCKER_CMD_DEV) up $(FLAGS)

down :
	$(DOCKER_CMD_DEV) down