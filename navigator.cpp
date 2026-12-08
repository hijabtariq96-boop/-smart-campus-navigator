// Smart Campus Navigator - distance tool
// Build: g++ -std=c++17 navigator.cpp -o navigator
// Usage: ./navigator <lat1> <lng1> <lat2> <lng2>
#include <cmath>
#include <cstdlib>
#include <iostream>
double rad(double d) { return d * M_PI / 180.0; }
double haversineKm(double a, double b, double c, double d) {
    const double R = 6371.0, dl = rad(c - a), dn = rad(d - b);
    double h = std::pow(std::sin(dl / 2), 2) + std::cos(rad(a)) * std::cos(rad(c)) * std::pow(std::sin(dn / 2), 2);
    return 2 * R * std::asin(std::sqrt(h));
}
int main(int argc, char** argv) {
    if (argc != 5) { std::cerr << "Usage: navigator <lat1> <lng1> <lat2> <lng2>\n"; return 1; }
    double m = haversineKm(atof(argv[1]), atof(argv[2]), atof(argv[3]), atof(argv[4])) * 1000;
    std::cout << "Distance: " << (int)m << " m\nWalking time: about " << std::max(1, (int)std::round(m / 80)) << " min\n";
    return 0;
}
