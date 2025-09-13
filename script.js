// Configuración global de Chart.js
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#666';

// Variables globales para las gráficas
let inventoryMovementChart, locationChart, forecastChart, seasonalityChart, alertsChart;

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeCharts();
    initializeTooltips();
    startRealTimeUpdates();
});

// Función para inicializar las pestañas
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remover clase active de todos los botones y contenidos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Agregar clase active al botón clickeado y su contenido
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Redimensionar gráficas cuando se cambia de pestaña
            setTimeout(() => {
                resizeCharts();
            }, 100);
        });
    });
}

// Función para inicializar todas las gráficas
function initializeCharts() {
    createInventoryMovementChart();
    createLocationChart();
    createForecastChart();
    createSeasonalityChart();
    createAlertsChart();
}

// Gráfica de movimiento de inventario (RF01)
function createInventoryMovementChart() {
    const ctx = document.getElementById('inventoryMovementChart').getContext('2d');
    
    inventoryMovementChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Día 1', 'Día 2', 'Día 3', 'Día 4', 'Día 5', 'Día 6', 'Día 7', 'Día 8', 'Día 9', 'Día 10', 'Día 11', 'Día 12', 'Día 13', 'Día 14', 'Día 15', 'Día 16', 'Día 17', 'Día 18', 'Día 19', 'Día 20', 'Día 21', 'Día 22', 'Día 23', 'Día 24', 'Día 25', 'Día 26', 'Día 27', 'Día 28', 'Día 29', 'Día 30'],
            datasets: [{
                label: 'Entradas',
                data: [45, 52, 38, 67, 43, 58, 72, 49, 61, 55, 48, 63, 57, 71, 44, 59, 66, 53, 47, 62, 58, 69, 51, 64, 46, 73, 55, 48, 67, 52],
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }, {
                label: 'Salidas',
                data: [38, 45, 52, 41, 58, 47, 63, 55, 49, 62, 57, 44, 61, 48, 66, 53, 47, 59, 64, 51, 58, 46, 62, 55, 69, 48, 61, 57, 44, 58],
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#3498db',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Días'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Cantidad de Productos'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// Gráfica de distribución por ubicaciones (RF01)
function createLocationChart() {
    const ctx = document.getElementById('locationChart').getContext('2d');
    
    locationChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Almacén Central', 'Sucursal Norte', 'Sucursal Sur', 'Sucursal Este', 'Sucursal Oeste'],
            datasets: [{
                data: [35, 20, 18, 15, 12],
                backgroundColor: [
                    '#3498db',
                    '#e74c3c',
                    '#2ecc71',
                    '#f39c12',
                    '#9b59b6'
                ],
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#3498db',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '% del inventario total';
                        }
                    }
                }
            }
        }
    });
}

// Gráfica de pronósticos vs realidad (RF03)
function createForecastChart() {
    const ctx = document.getElementById('forecastChart').getContext('2d');
    
    forecastChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
            datasets: [{
                label: 'Demanda Real',
                data: [120, 135, 142, 138, 155, 168, 175, 162, 148, 134, 141, 158],
                borderColor: '#2ecc71',
                backgroundColor: 'rgba(46, 204, 113, 0.1)',
                borderWidth: 3,
                fill: false,
                tension: 0.4
            }, {
                label: 'Pronóstico',
                data: [125, 130, 145, 140, 150, 165, 170, 160, 150, 140, 145, 155],
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                borderDash: [5, 5],
                fill: false,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#3498db',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Meses'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Unidades Vendidas'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// Gráfica de análisis de estacionalidad (RF03)
function createSeasonalityChart() {
    const ctx = document.getElementById('seasonalityChart').getContext('2d');
    
    seasonalityChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
            datasets: [{
                label: 'Factor Estacional',
                data: [0.85, 0.92, 1.15, 1.08, 1.25, 1.35, 1.40, 1.20, 1.05, 0.95, 1.10, 1.30],
                backgroundColor: [
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(46, 204, 113, 0.8)',
                    'rgba(155, 89, 182, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(46, 204, 113, 0.8)',
                    'rgba(155, 89, 182, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(46, 204, 113, 0.8)',
                    'rgba(155, 89, 182, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(46, 204, 113, 0.8)',
                    'rgba(155, 89, 182, 0.8)'
                ],
                borderColor: [
                    '#3498db',
                    '#2ecc71',
                    '#9b59b6',
                    '#3498db',
                    '#2ecc71',
                    '#9b59b6',
                    '#3498db',
                    '#2ecc71',
                    '#9b59b6',
                    '#3498db',
                    '#2ecc71',
                    '#9b59b6'
                ],
                borderWidth: 2,
                borderRadius: 5,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#3498db',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const factor = context.parsed.y;
                            let interpretation = '';
                            if (factor > 1.2) interpretation = ' (Alta demanda estacional)';
                            else if (factor < 0.9) interpretation = ' (Baja demanda estacional)';
                            else interpretation = ' (Demanda normal)';
                            return 'Factor: ' + factor + interpretation;
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Meses'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Factor Estacional'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    min: 0.5,
                    max: 1.5
                }
            }
        }
    });
}

// Gráfica de distribución de alertas (RF05)
function createAlertsChart() {
    const ctx = document.getElementById('alertsChart').getContext('2d');
    
    alertsChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Críticas', 'Advertencias', 'Informativas', 'Resueltas'],
            datasets: [{
                data: [8, 15, 23, 12],
                backgroundColor: [
                    '#dc3545',
                    '#ffc107',
                    '#17a2b8',
                    '#28a745'
                ],
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#3498db',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + context.parsed + ' (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

// Función para redimensionar gráficas
function resizeCharts() {
    const charts = [inventoryMovementChart, locationChart, forecastChart, seasonalityChart, alertsChart];
    charts.forEach(chart => {
        if (chart) {
            chart.resize();
        }
    });
}

// Función para inicializar tooltips
function initializeTooltips() {
    // Los tooltips se manejan con CSS, pero podemos agregar funcionalidad adicional aquí
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Función para simular actualizaciones en tiempo real
function startRealTimeUpdates() {
    // Simular actualizaciones cada 30 segundos
    setInterval(() => {
        updateInventoryData();
        updateAlertData();
    }, 30000);
}

// Función para actualizar datos de inventario
function updateInventoryData() {
    // Actualizar números en el resumen
    const statNumbers = document.querySelectorAll('.stat-item .stat-number');
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
        const variation = Math.floor(Math.random() * 6) - 3; // -3 a +3
        const newValue = Math.max(0, currentValue + variation);
        
        if (stat.textContent.includes('$')) {
            stat.textContent = '$' + (newValue / 1000).toFixed(1) + 'M';
        } else {
            stat.textContent = newValue;
        }
    });
    
    // Actualizar timestamps en la tabla
    const timestamps = document.querySelectorAll('#inventoryTable tbody td:last-child');
    timestamps.forEach(timestamp => {
        const minutes = Math.floor(Math.random() * 5) + 1;
        timestamp.textContent = `Hace ${minutes} min`;
    });
}

// Función para actualizar datos de alertas
function updateAlertData() {
    // Actualizar números de alertas
    const alertStats = document.querySelectorAll('.alerts-card .stat-number');
    alertStats.forEach(stat => {
        const currentValue = parseInt(stat.textContent);
        const variation = Math.floor(Math.random() * 3) - 1; // -1 a +1
        const newValue = Math.max(0, currentValue + variation);
        stat.textContent = newValue;
    });
    
    // Actualizar timestamps de alertas
    const alertTimes = document.querySelectorAll('.alert-time');
    alertTimes.forEach(time => {
        const minutes = Math.floor(Math.random() * 10) + 1;
        time.textContent = `Hace ${minutes} minutos`;
    });
}

// Función para manejar acciones de alertas
function handleAlertAction(button, action) {
    const alertItem = button.closest('.alert-item');
    
    switch(action) {
        case 'resolve':
            alertItem.style.opacity = '0.5';
            button.textContent = 'Resuelto';
            button.disabled = true;
            break;
        case 'review':
            button.textContent = 'Revisando...';
            setTimeout(() => {
                button.textContent = 'Revisado';
                button.disabled = true;
            }, 2000);
            break;
        case 'view':
            button.textContent = 'Viendo...';
            setTimeout(() => {
                button.textContent = 'Visto';
                button.disabled = true;
            }, 1000);
            break;
        case 'schedule':
            button.textContent = 'Programando...';
            setTimeout(() => {
                button.textContent = 'Programado';
                button.disabled = true;
            }, 1500);
            break;
    }
}

// Agregar event listeners para botones de acción
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-action')) {
        const buttonText = e.target.textContent.toLowerCase();
        let action = 'resolve';
        
        if (buttonText.includes('revisar')) action = 'review';
        else if (buttonText.includes('ver')) action = 'view';
        else if (buttonText.includes('programar')) action = 'schedule';
        
        handleAlertAction(e.target, action);
    }
});

// Función para exportar datos (simulada)
function exportData(type) {
    const messages = {
        inventory: 'Exportando datos de inventario...',
        forecast: 'Exportando pronósticos...',
        alerts: 'Exportando historial de alertas...'
    };
    
    alert(messages[type] || 'Exportando datos...');
}

// Función para filtrar datos en tablas
function filterTable(tableId, columnIndex, filterValue) {
    const table = document.getElementById(tableId);
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const cell = rows[i].getElementsByTagName('td')[columnIndex];
        if (cell) {
            const text = cell.textContent.toLowerCase();
            const shouldShow = text.includes(filterValue.toLowerCase());
            rows[i].style.display = shouldShow ? '' : 'none';
        }
    }
}

// Función para ordenar tablas
function sortTable(tableId, columnIndex) {
    const table = document.getElementById(tableId);
    const tbody = table.getElementsByTagName('tbody')[0];
    const rows = Array.from(tbody.getElementsByTagName('tr'));
    
    rows.sort((a, b) => {
        const aText = a.getElementsByTagName('td')[columnIndex].textContent;
        const bText = b.getElementsByTagName('td')[columnIndex].textContent;
        
        // Intentar comparar como números
        const aNum = parseFloat(aText.replace(/[^\d.-]/g, ''));
        const bNum = parseFloat(bText.replace(/[^\d.-]/g, ''));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return aNum - bNum;
        }
        
        return aText.localeCompare(bText);
    });
    
    rows.forEach(row => tbody.appendChild(row));
}

// Función para mostrar/ocultar detalles de gráficas
function toggleChartDetails(chartId) {
    const chartContainer = document.getElementById(chartId).closest('.chart-card');
    const details = chartContainer.querySelector('.chart-details');
    
    if (details) {
        details.style.display = details.style.display === 'none' ? 'block' : 'none';
    }
}

// Función para actualizar gráficas con nuevos datos
function updateChartData(chart, newData) {
    chart.data.datasets.forEach((dataset, index) => {
        if (newData[index]) {
            dataset.data = newData[index];
        }
    });
    chart.update('active');
}

// Función para generar reportes (simulada)
function generateReport(type) {
    const reportTypes = {
        inventory: 'Reporte de Inventario',
        forecast: 'Reporte de Pronósticos',
        alerts: 'Reporte de Alertas'
    };
    
    const reportName = reportTypes[type] || 'Reporte';
    alert(`Generando ${reportName}...\n\nEl reporte se descargará en unos momentos.`);
}

// Función para configurar notificaciones
function configureNotifications() {
    alert('Configuración de Notificaciones:\n\n• Alertas críticas: Inmediatas\n• Advertencias: Cada 15 minutos\n• Informativas: Diarias\n• Resumen: Semanal');
}

// Función para acceder a la configuración del sistema
function openSystemSettings() {
    alert('Configuración del Sistema:\n\n• Actualización automática: Activada\n• Intervalo de sincronización: 30 segundos\n• Historial de datos: 12 meses\n• Backup automático: Diario');
}

// Agregar funcionalidad de búsqueda en tiempo real
function setupSearch() {
    const searchInputs = document.querySelectorAll('input[type="search"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value;
            const tableId = this.getAttribute('data-table');
            
            if (tableId) {
                filterTable(tableId, 1, searchTerm); // Buscar en la columna de nombre
            }
        });
    });
}

// Inicializar funcionalidades adicionales
document.addEventListener('DOMContentLoaded', function() {
    setupSearch();
    
    // Agregar animaciones a las tarjetas
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    });
    
    cards.forEach(card => {
        observer.observe(card);
    });
});

// CSS para animaciones adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .card {
        opacity: 0;
        transform: translateY(30px);
    }
`;
document.head.appendChild(style);
