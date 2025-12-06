// all cars in the data base to choose from
export const MAKE_MODEL_MAP = {
  Acura: ["ILX", "MDX", "RDX", "TLX"],
  Audi: ["A3", "A4", "A6", "Q5", "Q7"],
  BMW: ["3 Series", "5 Series", "X3", "X5"],
  Buick: ["Encore", "Enclave", "LaCrosse"],
  Cadillac: ["CT4", "CT5", "Escalade"],
  Chevrolet: ["Camaro", "Corvette", "Cruze", "Equinox", "Malibu", "Silverado"],
  Chrysler: ["300", "Pacifica"],
  Dodge: ["Challenger", "Charger", "Durango"],
  Ford: ["Escape", "Explorer", "F-150", "Focus", "Mustang"],
  GMC: ["Acadia", "Sierra", "Terrain"],
  Honda: ["Accord", "Civic", "CR-V", "Pilot"],
  Hyundai: ["Elantra", "Santa Fe", "Sonata", "Tucson"],
  Infiniti: ["Q50", "QX50", "QX60"],
  Jaguar: ["F-PACE", "XE", "XF"],
  Jeep: ["Cherokee", "Compass", "Grand Cherokee", "Wrangler"],
  Kia: ["Forte", "Optima", "Sorento", "Sportage"],
  LandRover: ["Defender", "Discovery", "Range Rover"],
  Lexus: ["ES", "GS", "IS", "NX", "RX"],
  Lincoln: ["Aviator", "Corsair", "Nautilus"],
  Mazda: ["CX-5", "CX-9", "Mazda3", "Mazda6"],
  Mercedes: ["C-Class", "E-Class", "GLC", "GLE"],
  MINI: ["Cooper", "Countryman"],
  Mitsubishi: ["Eclipse Cross", "Outlander"],
  Nissan: ["Altima", "Maxima", "Pathfinder", "Rogue", "Sentra"],
  Porsche: ["Cayenne", "Macan", "Panamera", "911"],
  Ram: ["1500", "2500"],
  Subaru: ["Forester", "Impreza", "Outback", "WRX"],
  Tesla: ["Model 3", "Model S", "Model X", "Model Y"],
  Toyota: ["Camry", "Corolla", "Highlander", "RAV4", "Tacoma"],
  Volkswagen: ["Golf", "Jetta", "Passat", "Tiguan"],
  Volvo: ["S60", "XC40", "XC60", "XC90"],
};

export const MAKES = Object.keys(MAKE_MODEL_MAP).sort();

export const YEARS = Array.from({ length: 2025 - 1995 + 1 }, (_, i) => 1995 + i); // choose years from 1995-2025
