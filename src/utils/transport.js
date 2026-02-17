function getTransportMode(distance) {
    if (distance >= 500) {
        return { mode: "Aeroplane", rate: 1 };
    } else if (distance >= 100) {
        return { mode: "Truck", rate: 2 };
    } else {
        return { mode: "Mini Van", rate: 3 };
    }
}

module.exports = getTransportMode;
