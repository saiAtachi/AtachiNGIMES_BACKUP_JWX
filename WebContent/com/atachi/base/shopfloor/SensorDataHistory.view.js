sap.ui.jsview("com.atachi.base.shopfloor.SensorDataHistory", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.SensorDataHistory";
    },
    createContent: function(oController) {
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['100px', '550px', '100px', '250px', '100px']
        });
        /*setInterval(function() {
								//Sensorload();
							 gethumiditydata();
								
								
						 },595000);
	
							setInterval(function() {
								
								//Sensorload3();
								getEnergydata();
							
							},590000);*/
        var sensorTextView = new sap.ui.commons.TextView({
            text: " Sensor Data History ",
            tooltip: "Sensor",
            wrapping: false,
            width: "550px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lable-text1");
        var pulseTextView = new sap.ui.commons.TextView({
            text: " Product Count Sensor Data  ",
            tooltip: "Pulse",
            wrapping: false,
            width: "550px",
            textAlign: sap.ui.core.TextAlign.Left,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lable-text");
        var energyTextView = new sap.ui.commons.TextView({
            text: " Energy Sensor Data  ",
            tooltip: "Energy",
            wrapping: false,
            width: "550px",
            textAlign: sap.ui.core.TextAlign.Left,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lable-text");
        HumidityTable = new sap.ui.table.DataTable({
            title: "Product Count Sensor History",
            visibleRowCount: 5,
            width: "600px",
            height: '250px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "S.NO"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "IndexValue"),
            sortProperty: "IndexValue",
            filterProperty: "IndexValue"
        }));
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Date"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "UtcDate"),
            sortProperty: "UtcDate",
            filterProperty: "UtcDate"
        }));
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Count"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Temperature"),
            sortProperty: "Temperature",
            filterProperty: "Temperature"
        }));
        HumidityTableModel = new sap.ui.model.json.JSONModel();
        gethumiditydata();

        function gethumiditydata() {
            //  var viewData2={};
            var viewData = {};
            viewData.EntityName = "PulseCounterDataHistory";
            viewData.OrderBy = [{
                ColumnName: "IndexValue",
                Desc: true
            }];
            viewData.Limit = 50;
            viewData.TimeZone = [{
                ColumnName: "UtcDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService1.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    console.log("Tabledata--", data);
                    //return false;
                    HumidityTableModel.setData({
                        pulseTableValues: data
                    });
                    HumidityTable.setModel(HumidityTableModel);
                    HumidityTable.bindRows("/pulseTableValues");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        EnergyDataTable = new sap.ui.table.DataTable({
            title: "Energy Sensor History",
            visibleRowCount: 5,
            width: "600px",
            height: '250px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        EnergyDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "S.NO"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "IndexValue"),
            sortProperty: "IndexValue",
            filterProperty: "IndexValue"
        }));
        EnergyDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Date"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "UtcDate"),
            sortProperty: "UtcDate",
            filterProperty: "UtcDate"
        }));
        EnergyDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Energy Consumption"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "SumTemp"),
            sortProperty: "SumTemp",
            filterProperty: "SumTemp"
        }));
        EnergyTableModel = new sap.ui.model.json.JSONModel();
        getEnergydata();

        function getEnergydata() {
            //  var viewData2={};
            var viewData = {};
            viewData.EntityName = "ElectricityData";
            viewData.OrderBy = [{
                ColumnName: "IndexValue",
                Desc: true
            }];
            viewData.Limit = 50;
            viewData.TimeZone = [{
                ColumnName: "UtcDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService1.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    console.log("Tabledata--", data);
                    //return false;
                    EnergyTableModel.setData({
                        energyTableValues: data
                    });
                    EnergyDataTable.setModel(EnergyTableModel);
                    EnergyDataTable.bindRows("/energyTableValues");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        layout.createRow("", sensorTextView);
        layout.createRow("");
        layout.createRow("", pulseTextView);
        layout.createRow("");
        HumidityTableDT = new sap.ui.commons.layout.MatrixLayoutCell();
        HumidityTableDT.setColSpan(8);
        HumidityTableDT.addContent(HumidityTable);
        layout.createRow("", HumidityTableDT);
        layout.createRow("");
        layout.createRow("", energyTextView);
        layout.createRow("");
        EnergyTableDT = new sap.ui.commons.layout.MatrixLayoutCell();
        EnergyTableDT.setColSpan(8);
        EnergyTableDT.addContent(EnergyDataTable);
        layout.createRow("", EnergyTableDT);
        layout.createRow("");
        return layout;
    }
});