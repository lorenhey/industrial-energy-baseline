/**
 * industrial-energy-baseline - Curated Industrial Datasets & Standards Guidelines
 * ISO 50001 / ISO 50006 / IPMVP / ASHRAE Guideline 14
 */

const INDUSTRIAL_DATASETS = {
  boxmark_leather: {
    id: "boxmark_leather",
    name: "Planta de Curtido y Acabado de Cuero Automotriz (Boxmark Industrial)",
    name_en: "Automotive Leather Tanning & Finishing Plant (Boxmark Industrial)",
    description: "Monitoreo mensual de 24 períodos de consumo de gas natural (m³) en calderas de vapor para túneles de secado continuo y electricidad (kWh) en líneas de terminado vs producción (m² de cuero procesado) y Grados Día de Calefacción (HDD 18°C). En el mes 13 se implementó aislación térmica de líneas de vapor, recuperación de condensados y quemadores modulantes.",
    description_en: "24-month monitoring of natural gas consumption (m³) in steam boilers for continuous drying tunnels and electricity (kWh) in finishing lines vs. production (m² of processed leather) and Heating Degree Days (HDD 18°C). In month 13, steam line thermal insulation, condensate recovery, and modulating burners were implemented.",
    energyUnit: "m³ GN",
    energyUnit_en: "m³ NG",
    energyLabel: "Gas Natural",
    energyLabel_en: "Natural Gas",
    targetCol: "gas_m3",
    dateCol: "periodo",
    baselineEndIdx: 11, // Períodos 0 a 11 son Línea Base 2020
    interventionDescription: "Mes 13 (Ene 2021): Retrofit integral de aislamiento en ramales de vapor de secaderos, trampa de vapor termodinámica y purga automática de calderas.",
    interventionDescription_en: "Month 13 (Jan 2021): Comprehensive thermal insulation retrofit on dryer steam headers, thermodynamic steam traps, and automatic boiler blowdown.",
    drivers: [
      { id: "produccion_m2", label: "Producción de Cuero", label_en: "Leather Production", unit: "m²", description: "Superficie neta de cuero vacuno terminado para tapicería automotriz", description_en: "Net surface area of finished bovine leather for automotive upholstery" },
      { id: "hdd_18c", label: "Grados Día Calefacción (HDD 18°C)", label_en: "Heating Degree Days (HDD 18°C)", unit: "°C·día", unit_en: "°C·day", description: "Demanda térmica externa que impacta en pérdidas de naves y aire de reposición de secaderos", description_en: "External thermal demand affecting hall losses and dryer make-up air" },
      { id: "horas_marcha", label: "Horas Operativas de Caldera", label_en: "Boiler Operating Hours", unit: "h", description: "Horas efectivas en régimen de generación de vapor a 7 bar", description_en: "Effective operating hours generating steam at 7 bar" }
    ],
    enpi: {
      name: "Consumo Específico Térmico (SEC)",
      name_en: "Specific Thermal Energy Consumption (SEC)",
      unit: "m³/m²",
      formula: "gas_m3 / produccion_m2"
    },
    data: [
      // Período 2020 (Línea Base: 12 meses)
      { periodo: "2020-01", produccion_m2: 42500, hdd_18c: 12, horas_marcha: 540, gas_m3: 38200, kwh: 124500 },
      { periodo: "2020-02", produccion_m2: 39800, hdd_18c: 18, horas_marcha: 510, gas_m3: 36400, kwh: 118200 },
      { periodo: "2020-03", produccion_m2: 45200, hdd_18c: 45, horas_marcha: 575, gas_m3: 41800, kwh: 131400 },
      { periodo: "2020-04", produccion_m2: 46100, hdd_18c: 110, horas_marcha: 580, gas_m3: 45600, kwh: 133800 },
      { periodo: "2020-05", produccion_m2: 48300, hdd_18c: 210, horas_marcha: 610, gas_m3: 52100, kwh: 139500 },
      { periodo: "2020-06", produccion_m2: 44700, hdd_18c: 320, horas_marcha: 570, gas_m3: 55400, kwh: 132100 },
      { periodo: "2020-07", produccion_m2: 43200, hdd_18c: 360, horas_marcha: 560, gas_m3: 56800, kwh: 129000 },
      { periodo: "2020-08", produccion_m2: 47900, hdd_18c: 280, horas_marcha: 605, gas_m3: 55200, kwh: 138600 },
      { periodo: "2020-09", produccion_m2: 49100, hdd_18c: 140, horas_marcha: 615, gas_m3: 49800, kwh: 141200 },
      { periodo: "2020-10", produccion_m2: 51200, hdd_18c: 75, horas_marcha: 635, gas_m3: 48700, kwh: 146800 },
      { periodo: "2020-11", produccion_m2: 50400, hdd_18c: 30, horas_marcha: 625, gas_m3: 45200, kwh: 144500 },
      { periodo: "2020-12", produccion_m2: 38100, hdd_18c: 8, horas_marcha: 480, gas_m3: 34100, kwh: 112300 },
      // Período 2021 (Período de Reporte: con mejoras operativas aplicadas)
      { periodo: "2021-01", produccion_m2: 43800, hdd_18c: 10, horas_marcha: 545, gas_m3: 34900, kwh: 122100 },
      { periodo: "2021-02", produccion_m2: 41200, hdd_18c: 15, horas_marcha: 520, gas_m3: 32800, kwh: 116400 },
      { periodo: "2021-03", produccion_m2: 47100, hdd_18c: 40, horas_marcha: 585, gas_m3: 38100, kwh: 128900 },
      { periodo: "2021-04", produccion_m2: 48500, hdd_18c: 115, horas_marcha: 595, gas_m3: 41200, kwh: 131500 },
      { periodo: "2021-05", produccion_m2: 50200, hdd_18c: 225, horas_marcha: 620, gas_m3: 47200, kwh: 137000 },
      { periodo: "2021-06", produccion_m2: 46100, hdd_18c: 335, horas_marcha: 575, gas_m3: 49500, kwh: 128400 },
      { periodo: "2021-07", produccion_m2: 45000, hdd_18c: 370, horas_marcha: 565, gas_m3: 50100, kwh: 126200 },
      { periodo: "2021-08", produccion_m2: 49500, hdd_18c: 290, horas_marcha: 610, gas_m3: 49200, kwh: 135800 },
      { periodo: "2021-09", produccion_m2: 52000, hdd_18c: 135, horas_marcha: 630, gas_m3: 45300, kwh: 141000 },
      { periodo: "2021-10", produccion_m2: 53500, hdd_18c: 70, horas_marcha: 645, gas_m3: 44100, kwh: 145100 },
      { periodo: "2021-11", produccion_m2: 51800, hdd_18c: 25, horas_marcha: 630, gas_m3: 40900, kwh: 140200 },
      { periodo: "2021-12", produccion_m2: 40200, hdd_18c: 12, horas_marcha: 495, gas_m3: 31800, kwh: 111900 }
    ]
  },

  air_compressors: {
    id: "air_compressors",
    name: "Central de Compresores de Aire Comprimido (Planta Industrial)",
    name_en: "Compressed Air Plant (Industrial Facility)",
    description: "Evaluación quincenal del consumo eléctrico (kWh) en sala de 3 compresores de tornillo rotativo de 75 kW y 90 kW frente a volumen de aire comprimido suministrado (Nm³ a 7.5 bar), horas en carga y presión media en colector. En el período 13 se repararon fugas en la red neumática y se instaló secuenciador de cascada.",
    description_en: "Biweekly evaluation of electrical consumption (kWh) in a 3-compressor rotary screw station (75 kW & 90 kW) vs. delivered compressed air volume (Nm³ at 7.5 bar), loaded hours, and average header pressure. In period 13, pneumatic network leaks were repaired and a cascade sequencer was installed.",
    energyUnit: "kWh",
    energyUnit_en: "kWh",
    energyLabel: "Electricidad Central Aire",
    energyLabel_en: "Compressed Air Electricity",
    targetCol: "kwh_electricidad",
    dateCol: "quincena",
    baselineEndIdx: 11,
    interventionDescription: "Quincena 13: Campaña de ultrasonido para eliminación de 42 fugas de aire comprimido y ajuste de banda de presión de 8.2 bar a 7.2 bar con control de velocidad variable.",
    interventionDescription_en: "Period 13: Ultrasonic leak survey eliminating 42 compressed-air leaks and pressure band reduction from 8.2 bar to 7.2 bar with VSD control.",
    drivers: [
      { id: "volumen_nm3", label: "Volumen de Aire Suministrado", label_en: "Delivered Air Volume", unit: "Nm³", description: "Caudal volumétrico total normalizado de aire comprimido suministrado a planta", description_en: "Total normalized volumetric flow of compressed air delivered to the plant" },
      { id: "horas_carga", label: "Horas de Compresores en Carga", label_en: "Compressor Loaded Hours", unit: "h", description: "Tiempo total de los compresores operando con admisión abierta", description_en: "Total compressor operating time under load" },
      { id: "presion_media_bar", label: "Presión Media de Red", label_en: "Average Network Pressure", unit: "bar", description: "Presión manométrica de entrega medida en el pulmón principal", description_en: "Gauge delivery pressure measured at the main receiver" }
    ],
    enpi: {
      name: "Consumo Específico de Aire (SEC)",
      name_en: "Specific Air Energy Consumption (SEC)",
      unit: "kWh/100 Nm³",
      formula: "(kwh_electricidad / volumen_nm3) * 100"
    },
    data: [
      { quincena: "Q1-2020", volumen_nm3: 215000, horas_carga: 520, presion_media_bar: 8.2, kwh_electricidad: 34800 },
      { quincena: "Q2-2020", volumen_nm3: 228000, horas_carga: 545, presion_media_bar: 8.2, kwh_electricidad: 36700 },
      { quincena: "Q3-2020", volumen_nm3: 195000, horas_carga: 480, presion_media_bar: 8.3, kwh_electricidad: 32100 },
      { quincena: "Q4-2020", volumen_nm3: 242000, horas_carga: 570, presion_media_bar: 8.1, kwh_electricidad: 38600 },
      { quincena: "Q5-2020", volumen_nm3: 255000, horas_carga: 590, presion_media_bar: 8.2, kwh_electricidad: 40500 },
      { quincena: "Q6-2020", volumen_nm3: 238000, horas_carga: 560, presion_media_bar: 8.2, kwh_electricidad: 37900 },
      { quincena: "Q7-2020", volumen_nm3: 260000, horas_carga: 605, presion_media_bar: 8.3, kwh_electricidad: 41800 },
      { quincena: "Q8-2020", volumen_nm3: 248000, horas_carga: 580, presion_media_bar: 8.1, kwh_electricidad: 39400 },
      { quincena: "Q9-2020", volumen_nm3: 270000, horas_carga: 620, presion_media_bar: 8.2, kwh_electricidad: 43100 },
      { quincena: "Q10-2020", volumen_nm3: 265000, horas_carga: 610, presion_media_bar: 8.2, kwh_electricidad: 42200 },
      { quincena: "Q11-2020", volumen_nm3: 230000, horas_carga: 540, presion_media_bar: 8.3, kwh_electricidad: 37100 },
      { quincena: "Q12-2020", volumen_nm3: 180000, horas_carga: 440, presion_media_bar: 8.2, kwh_electricidad: 29800 },
      { quincena: "Q13-2021", volumen_nm3: 205000, horas_carga: 460, presion_media_bar: 7.3, kwh_electricidad: 28400 },
      { quincena: "Q14-2021", volumen_nm3: 218000, horas_carga: 485, presion_media_bar: 7.3, kwh_electricidad: 30100 },
      { quincena: "Q15-2021", volumen_nm3: 190000, horas_carga: 435, presion_media_bar: 7.2, kwh_electricidad: 26800 },
      { quincena: "Q16-2021", volumen_nm3: 232000, horas_carga: 505, presion_media_bar: 7.3, kwh_electricidad: 31900 },
      { quincena: "Q17-2021", volumen_nm3: 246000, horas_carga: 525, presion_media_bar: 7.3, kwh_electricidad: 33700 },
      { quincena: "Q18-2021", volumen_nm3: 228000, horas_carga: 495, presion_media_bar: 7.2, kwh_electricidad: 31200 },
      { quincena: "Q19-2021", volumen_nm3: 250000, horas_carga: 535, presion_media_bar: 7.3, kwh_electricidad: 34400 },
      { quincena: "Q20-2021", volumen_nm3: 240000, horas_carga: 515, presion_media_bar: 7.3, kwh_electricidad: 32900 },
      { quincena: "Q21-2021", volumen_nm3: 260000, horas_carga: 550, presion_media_bar: 7.3, kwh_electricidad: 35800 },
      { quincena: "Q22-2021", volumen_nm3: 254000, horas_carga: 540, presion_media_bar: 7.2, kwh_electricidad: 34900 },
      { quincena: "Q23-2021", volumen_nm3: 225000, horas_carga: 485, presion_media_bar: 7.3, kwh_electricidad: 31100 },
      { quincena: "Q24-2021", volumen_nm3: 175000, horas_carga: 405, presion_media_bar: 7.2, kwh_electricidad: 24700 }
    ]
  },

  hvac_chiller: {
    id: "hvac_chiller",
    name: "Central de Agua Helada y Climatización HVAC (Chillers)",
    name_en: "Chilled Water & HVAC Plant (Chillers)",
    description: "Consumo mensual de energía eléctrica (kWh) de 2 chillers centrífugos de 400 TR y bombas de distribución en función de los Grados Día de Refrigeración (CDD 22°C), caudal de agua helada recirculada (m³) y horas de ocupación. En el mes 13 se ajustó el control de temperatura de condensación flotante y válvulas PICV.",
    description_en: "Monthly electricity consumption (kWh) of two 400-TR centrifugal chillers and distribution pumps vs. Cooling Degree Days (CDD 22°C), recirculated chilled water volume (m³), and occupancy hours. In month 13, floating condensing temperature control and PICV balancing were implemented.",
    energyUnit: "kWh",
    energyUnit_en: "kWh",
    energyLabel: "Electricidad Chillers",
    energyLabel_en: "Chiller Electricity",
    targetCol: "kwh_hvac",
    dateCol: "mes",
    baselineEndIdx: 11,
    interventionDescription: "Mes 13: Optimización de setpoint de condensación en torres de enfriamiento, control por variador de bombas primarias-secundarias y balanceo hidrónico dinámico.",
    interventionDescription_en: "Month 13: Cooling tower condensing setpoint optimization, VFD control on primary-secondary pumps, and dynamic hydronic balancing.",
    drivers: [
      { id: "cdd_22c", label: "Grados Día Refrigeración (CDD 22°C)", label_en: "Cooling Degree Days (CDD 22°C)", unit: "°C·día", unit_en: "°C·day", description: "Carga térmica climática calculada con temperatura base de 22°C", description_en: "Weather cooling load calculated with a 22°C base temperature" },
      { id: "caudal_agua_m3", label: "Caudal de Agua Helada", label_en: "Chilled Water Volume", unit: "m³", description: "Volumen mensual de agua bombeada a 7°C hacia unidades de tratamiento de aire", description_en: "Monthly volume of 7°C chilled water pumped to air-handling units" },
      { id: "horas_planta", label: "Horas Operativas de Planta", label_en: "Plant Operating Hours", unit: "h", description: "Horas totales con áreas productivas y de ensamble climatizadas", description_en: "Total hours with conditioned production and assembly areas" }
    ],
    enpi: {
      name: "Rendimiento Global Chilling",
      name_en: "Overall Chilling Performance",
      unit: "kWh/m³ agua",
      unit_en: "kWh/m³ water",
      formula: "kwh_hvac / caudal_agua_m3"
    },
    data: [
      { mes: "2020-01", cdd_22c: 185, caudal_agua_m3: 38500, horas_planta: 480, kwh_hvac: 84200 },
      { mes: "2020-02", cdd_22c: 165, caudal_agua_m3: 36200, horas_planta: 450, kwh_hvac: 79100 },
      { mes: "2020-03", cdd_22c: 120, caudal_agua_m3: 31000, horas_planta: 490, kwh_hvac: 68400 },
      { mes: "2020-04", cdd_22c: 45, caudal_agua_m3: 24500, horas_planta: 480, kwh_hvac: 49500 },
      { mes: "2020-05", cdd_22c: 12, caudal_agua_m3: 19800, horas_planta: 510, kwh_hvac: 38200 },
      { mes: "2020-06", cdd_22c: 0, caudal_agua_m3: 17200, horas_planta: 480, kwh_hvac: 32500 },
      { mes: "2020-07", cdd_22c: 0, caudal_agua_m3: 16900, horas_planta: 470, kwh_hvac: 31800 },
      { mes: "2020-08", cdd_22c: 8, caudal_agua_m3: 18400, horas_planta: 500, kwh_hvac: 35100 },
      { mes: "2020-09", cdd_22c: 35, caudal_agua_m3: 23100, horas_planta: 505, kwh_hvac: 46700 },
      { mes: "2020-10", cdd_22c: 85, caudal_agua_m3: 28900, horas_planta: 520, kwh_hvac: 59300 },
      { mes: "2020-11", cdd_22c: 140, caudal_agua_m3: 33800, horas_planta: 510, kwh_hvac: 73500 },
      { mes: "2020-12", cdd_22c: 195, caudal_agua_m3: 40100, horas_planta: 430, kwh_hvac: 87900 },
      { mes: "2021-01", cdd_22c: 190, caudal_agua_m3: 39100, horas_planta: 485, kwh_hvac: 73800 },
      { mes: "2021-02", cdd_22c: 170, caudal_agua_m3: 37000, horas_planta: 455, kwh_hvac: 69500 },
      { mes: "2021-03", cdd_22c: 125, caudal_agua_m3: 31800, horas_planta: 495, kwh_hvac: 60100 },
      { mes: "2021-04", cdd_22c: 50, caudal_agua_m3: 25100, horas_planta: 485, kwh_hvac: 43600 },
      { mes: "2021-05", cdd_22c: 15, caudal_agua_m3: 20200, horas_planta: 515, kwh_hvac: 33900 },
      { mes: "2021-06", cdd_22c: 0, caudal_agua_m3: 17500, horas_planta: 485, kwh_hvac: 28800 },
      { mes: "2021-07", cdd_22c: 0, caudal_agua_m3: 17100, horas_planta: 475, kwh_hvac: 28200 },
      { mes: "2021-08", cdd_22c: 10, caudal_agua_m3: 18900, horas_planta: 505, kwh_hvac: 31100 },
      { mes: "2021-09", cdd_22c: 40, caudal_agua_m3: 23800, horas_planta: 510, kwh_hvac: 41200 },
      { mes: "2021-10", cdd_22c: 90, caudal_agua_m3: 29500, horas_planta: 525, kwh_hvac: 52400 },
      { mes: "2021-11", cdd_22c: 145, caudal_agua_m3: 34500, horas_planta: 515, kwh_hvac: 64900 },
      { mes: "2021-12", cdd_22c: 205, caudal_agua_m3: 41200, horas_planta: 440, kwh_hvac: 77500 }
    ]
  },

  steam_boiler: {
    id: "steam_boiler",
    name: "Caldera Industrial Acuotubular de Vapor Saturado",
    name_en: "Industrial Water-Tube Saturated Steam Boiler",
    description: "Evaluación de eficiencia y línea base de consumo de combustible (m³ gas natural) para caldera de 12 ton/h de vapor a 10 bar frente a producción neta de vapor (ton), temperatura de agua desaireada de alimentación (°C) y tasa de purga continua (%). En el mes 13 se instaló economizador para precalentamiento con gases de chimenea.",
    description_en: "Efficiency evaluation and fuel consumption baseline (m³ natural gas) for a 12 t/h, 10 bar steam boiler vs. net steam output (t), deaerated feedwater temperature (°C), and continuous blowdown rate (%). In month 13, a flue-gas economizer was installed for feedwater preheating.",
    energyUnit: "m³ Gas",
    energyUnit_en: "m³ Gas",
    energyLabel: "Gas Caldera Vapor",
    energyLabel_en: "Steam Boiler Gas",
    targetCol: "gas_combustible_m3",
    dateCol: "mes",
    baselineEndIdx: 11,
    interventionDescription: "Mes 13: Montaje de economizador de humos (baja de temperatura de chimenea de 220°C a 135°C), elevando la temperatura de agua de alimentación en 28°C y optimización de purgas por conductividad.",
    interventionDescription_en: "Month 13: Flue-gas economizer installation (stack temperature reduced from 220°C to 135°C), raising feedwater temperature by 28°C and optimizing conductivity-based blowdown.",
    drivers: [
      { id: "vapor_ton", label: "Vapor Saturado Generado", label_en: "Saturated Steam Generated", unit: "ton", unit_en: "t", description: "Producción neta de vapor industrial enviada al colector principal a 10 bar rel.", description_en: "Net industrial steam output delivered to the 10 bar(g) main header" },
      { id: "temp_alimentacion_c", label: "Temperatura Agua de Alimentación", label_en: "Feedwater Temperature", unit: "°C", description: "Temperatura media del agua ingresando desde el desaireador a la caldera", description_en: "Average water temperature entering the boiler from the deaerator" },
      { id: "purga_pct", label: "Tasa de Purga Continua", label_en: "Continuous Blowdown Rate", unit: "%", description: "Porcentaje de agua de purga para control de sólidos disueltos totales (TDS)", description_en: "Blowdown water percentage for total dissolved solids (TDS) control" }
    ],
    enpi: {
      name: "Razón Específica de Combustible (SFR)",
      name_en: "Specific Fuel Ratio (SFR)",
      unit: "m³ gas / ton vapor",
      unit_en: "m³ gas / t steam",
      formula: "gas_combustible_m3 / vapor_ton"
    },
    data: [
      { mes: "2020-01", vapor_ton: 4800, temp_alimentacion_c: 82, purga_pct: 4.8, gas_combustible_m3: 374000 },
      { mes: "2020-02", vapor_ton: 4500, temp_alimentacion_c: 81, purga_pct: 5.0, gas_combustible_m3: 352000 },
      { mes: "2020-03", vapor_ton: 5100, temp_alimentacion_c: 83, purga_pct: 4.6, gas_combustible_m3: 396000 },
      { mes: "2020-04", vapor_ton: 5300, temp_alimentacion_c: 82, purga_pct: 4.7, gas_combustible_m3: 412000 },
      { mes: "2020-05", vapor_ton: 5600, temp_alimentacion_c: 80, purga_pct: 5.2, gas_combustible_m3: 441000 },
      { mes: "2020-06", vapor_ton: 5400, temp_alimentacion_c: 78, purga_pct: 5.4, gas_combustible_m3: 429000 },
      { mes: "2020-07", vapor_ton: 5200, temp_alimentacion_c: 77, purga_pct: 5.3, gas_combustible_m3: 415000 },
      { mes: "2020-08", vapor_ton: 5500, temp_alimentacion_c: 79, purga_pct: 5.1, gas_combustible_m3: 434000 },
      { mes: "2020-09", vapor_ton: 5700, temp_alimentacion_c: 81, purga_pct: 4.8, gas_combustible_m3: 446000 },
      { mes: "2020-10", vapor_ton: 5900, temp_alimentacion_c: 82, purga_pct: 4.7, gas_combustible_m3: 460000 },
      { mes: "2020-11", vapor_ton: 5800, temp_alimentacion_c: 83, purga_pct: 4.5, gas_combustible_m3: 451000 },
      { mes: "2020-12", vapor_ton: 4400, temp_alimentacion_c: 84, purga_pct: 4.6, gas_combustible_m3: 341000 },
      { mes: "2021-01", vapor_ton: 4950, temp_alimentacion_c: 106, purga_pct: 3.5, gas_combustible_m3: 359000 },
      { mes: "2021-02", vapor_ton: 4650, temp_alimentacion_c: 105, purga_pct: 3.6, gas_combustible_m3: 338000 },
      { mes: "2021-03", vapor_ton: 5250, temp_alimentacion_c: 107, purga_pct: 3.4, gas_combustible_m3: 381000 },
      { mes: "2021-04", vapor_ton: 5450, temp_alimentacion_c: 106, purga_pct: 3.5, gas_combustible_m3: 396000 },
      { mes: "2021-05", vapor_ton: 5750, temp_alimentacion_c: 105, purga_pct: 3.7, gas_combustible_m3: 420000 },
      { mes: "2021-06", vapor_ton: 5550, temp_alimentacion_c: 104, purga_pct: 3.8, gas_combustible_m3: 407000 },
      { mes: "2021-07", vapor_ton: 5350, temp_alimentacion_c: 103, purga_pct: 3.8, gas_combustible_m3: 394000 },
      { mes: "2021-08", vapor_ton: 5650, temp_alimentacion_c: 105, purga_pct: 3.6, gas_combustible_m3: 414000 },
      { mes: "2021-09", vapor_ton: 5850, temp_alimentacion_c: 106, purga_pct: 3.5, gas_combustible_m3: 426000 },
      { mes: "2021-10", vapor_ton: 6050, temp_alimentacion_c: 107, purga_pct: 3.4, gas_combustible_m3: 439000 },
      { mes: "2021-11", vapor_ton: 5950, temp_alimentacion_c: 107, purga_pct: 3.4, gas_combustible_m3: 431000 },
      { mes: "2021-12", vapor_ton: 4550, temp_alimentacion_c: 108, purga_pct: 3.5, gas_combustible_m3: 328000 }
    ]
  }
};

const ISO_THRESHOLDS = {
  ashrae_monthly: {
    cv_rmse_max: 15.0,
    nmbe_max: 0.5,
    r2_min: 0.75,
    p_value_max: 0.05
  },
  ashrae_daily: {
    cv_rmse_max: 30.0,
    nmbe_max: 10.0,
    r2_min: 0.70,
    p_value_max: 0.05
  }
};
