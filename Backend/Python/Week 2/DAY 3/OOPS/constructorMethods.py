# class Car:
#     def __init__(self):
#         print("constructor method")

# obj = Car()


# class Car:
#     def __init__(self, make, model):
#         self.make = make
#         self.model = model
#         print(f"{self.make} - {self.model}")

# obj = Car("ford", "mustang")


class Car:
    def __init__(self, make, model):
        self.make = make
        self.model = model

    def drive(self, name):
        print(
            f"My name is {name}, i'am driving {self.make} and model {self.model}")


car1 = Car("ford", "mustang")
car1.drive("karthi")

car2 = Car("BMW", "Series7")
car2.drive("fasil")
