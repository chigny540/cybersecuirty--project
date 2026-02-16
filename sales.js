function getSize(hight, depth){
    var area = width * height;
    var volume = width * height * depth;
    var sizes = [area, volume];
    return sizes;
}

var areaone = getSize(3, 2, 5)[0];
var volumeOne = getSize(3, 2, 5)[1];