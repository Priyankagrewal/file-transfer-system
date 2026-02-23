Part A:
1. sed -n 's/Sales/Marketing/p' employees.txt
2. sed '/^[[:space:]]*$/d; /^#/d' logs.txt > cleaned_logs.txt
3. sed -E '/^[0-9]+ /s/^([0-9]+) ([^ ]+)/\1 "\2"/' employees.txt
4. sed -n '/ERROR/ { y/abcdefghijklmnopqrstuvwxyz/ABCDEFGHIJKLMNOPQRSTUVWXYZ/; p }' logs.txt

Part B:
1. awk '/^[0-9]+/ && $4 > 50000 { print $2, $4 }' employees.txt
2. awk '/^[0-9]+/ { sum += $4; count++ } END { if(count) print sum/count; else print 0 }' employees.txt
3. awk '/^[0-9]+/ { dept[$3]++ } END { for(d in dept) print d, dept[d] }' employees.txt
4. awk '{ level[$2]++ } END { for(l in level) print l, level[l] }' logs.txt