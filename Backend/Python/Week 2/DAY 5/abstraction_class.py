from abc import ABC, abstractmethod


class Vehicle(ABC):
    @abstractmethod
    def start(self):
        pass
    #concrete method
    def stop(self):
        print("vehicle is stooping")
