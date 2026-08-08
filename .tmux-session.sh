tmux send-keys -t "$1" "vim $3" C-m
tmux new-window -t "$1" -c $2
tmux send-keys -t "$1" "git status" C-m
tmux new-window -t "$1" -c $2
tmux select-window -t 1
tmux send-keys -t "$1:3" "python -m http.server" C-m
