from repository.ride_repo import create_ride, list_rides

def create_driver_ride(data):
    return create_ride(data)

def get_all_rides():
    return list_rides()