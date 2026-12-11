#!/bin/bash
export NODE_OPTIONS="--max-old-space-size=4096"

echo "请输入BUG号，输入  END 并回车结束： "

bug_message=""
line=""
while IFS= read -r line; do  
  if [[ $line == "END" ]]; then    
    break
  fi  
  bug_message+="$line"$'\n'
done


vite_dir="/home/user/data/datacool/main/datacool-dvi"

static_dir="/home/user/data/datacool/main/datacool-dvc/src/main/resources/static/dvi"


cd "$static_dir"

svn update

status="$(svn status)"


if [ -z "$status" ]; then
  
  for file in *; do svn delete --force "$file"; done
  sleep 5
  echo "****************************************************************************************删除************************************************************"
  # cd "$static_dir2"
  svn commit "./" -m "Remove all files from static directory"

else
  echo "$status****************************************************************************************无提交删除************************************************************"
  rm -rf "$static_dir"/*

fi





cd "$vite_dir"

npm run build &

wait

sleep 15

cd "$static_dir"

svn add ./* --depth infinity

wait
echo "***************************************************************************************提交完成************************************************************"
sleep 10

svn commit ./ -m "$bug_message"
