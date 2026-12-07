# if statement

if 10 > 5:
    print('yes')

if True: 
    print('yes')

if False: 
    print('yes')

if [1, 2]: 
    print('yes')

# else statement

if (10 > 20):
    print('true')
else:
    print('false')


# elif statement

mark = int(input('Enter your mark:'))

if mark > 90:
    print('A+')
elif mark > 80:
    print('B+')
elif mark > 70:
    print('C')
elif mark > 60:
    print('D')
else:
    print('failed')