def greet():
    return 'hello world'


print(greet())


def addition():
    a = 10
    b = 20
    print(a + b)


addition()


def add(a, b):
    print(a + b)


add(10, 30)


def detail(name, age):
    print(f"name: {name}")
    print(f"age: {age}")


detail(name="karthik", age=22)

# default arguments


def greet(name="guest"):
    print(f"Hello, {name}")


greet()
greet("Karthik")

# arbitary positional arguments


def number(*args):
    print(args)


number(1, 2, 3, 4)

# arbitary keyword arguments


def details(**kwargs):
    print(kwargs)
    print(kwargs['name'])


details(name="Arun", age="22", course="python")


def addition(a, b):
    return a+b


total = addition(10, 30)
print(total)
final_result = total * 2
print(final_result)


def calculation(a, b):
    add = a + b
    sub = a - b
    mul = a * b
    return add, sub, mul


print(calculation(20, 10))
# unpacking
a, b, c = calculation(20, 10)
print(a)
print(b)
print(c)


# Lambda Function
def add(x, b): return x+b


print((add(10, 5)))


def sqr(x): return x**2


print(sqr(2))

# generator fn


def gen_function():
    yield 0
    yield 1
    yield 2
    yield 3


result = gen_function()
print(next(result))
print(next(result))
print(next(result))
print(next(result))
# print(next(result)) #StopIteration


def generator_function():
    for i in range(1, 6):
        yield i


for num in generator_function():
    print(f"numbers {num}")


number = [10, 20, 30, 40]
my_iterator = iter(number)
print(next(my_iterator))
print(next(my_iterator))
print(next(my_iterator))
print(next(my_iterator))


# decorator function
def decorate_fun(fun):
    def wrapper():
        print('before')
        fun()
        print('after')
    return wrapper


@decorate_fun
def greet():
    print('hello')


greet()


# map(function,iterable)
number = [1, 2, 3, 4, 5]
result = list(map(lambda x: x**2, number))
print(result)


response = list(filter(lambda x: x > 3, number))
print(response)


