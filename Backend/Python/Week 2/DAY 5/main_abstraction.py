from abstraction_class import Vehicle

class Bike(Vehicle):
    def start(self):
        print("bike start with key")

class Car(Vehicle): 
    def start(self):
        print("car start with self")

class Scooty(Vehicle):
    def start(self):
        print("scooty start with kick")