sap.ui.jsview("com.atachi.base.shopfloor.Sensorcollection", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Sensorcollection";
    },
    createContent: function(oController) {
        var ServerResponse = null;
        //Sensorload2();
        Sensorload3();
        var TextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['250px', '530px', '220px']
        });
        var subTextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['280px', '600px', '160px']
        });
        imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg = new sap.ui.commons.Image({});
        oImg.setSrc("images/sri-krishnalogo.png");
        imageCell.removeAllContent();
        imageCell.addContent(oImg);
        imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg1 = new sap.ui.commons.Image({});
        oImg1.setSrc("images/logo1234.png");
        imageCell1.removeAllContent();
        imageCell1.addContent(oImg1);
        var MainTextView = new sap.ui.commons.TextView({
            text: " SENSOR DATA IMPORTING ",
            //tooltip : "Energy",
            //	wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablemain-text");
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['200px', '250px', '100px', '250px', '100px']
        });
        var sensorDCSButton1 = new sap.ui.commons.Button({
            text: "Count Sensor",
            width: '210px',
            height: '85px',
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: Sensorload2
        }).addStyleClass("Newproductcountbutton-text");
        var sensorDCSButton3 = new sap.ui.commons.Button({
            text: "Energy Sensor",
            width: '193px',
            height: '85px',
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: Sensorload3
        }).addStyleClass("Newproductcountbutton-text");
        var sensorDCSButton2 = new sap.ui.commons.Button({
           // text: "Energy Sensor",
            width: '50px',
            height: '115px',
            styled : false,
            //style: sap.ui.commons.ButtonStyle.Accept,
           // press: Sensorload3
        }).addStyleClass("butonWhit");
        setInterval(function() {
            Sensorload3();
        }, 10000);
        //	},3595000);
       setInterval(function() {
            Sensorload2();
        }, 20000);
        //},3590000);
        ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        ServerResponse.addStyleClass("lable1sub-text");

        function Sensorload2() {
            $.ajax({
                url: 'https://www.imonnit.com/json/GetAuthToken',
                data: {
                    username: 'Ravi',
                    password: 'Atachi123'
                },
                dataType: 'jsonp',
            }).done(function(results) {
                $.ajax({
                    type: "GET",
                    url: "https://www.imonnit.com/json/SensorGet/UmF2aTpBdGFjaGkxMjM=?sensorID=168352",
                    success: function(response) {
                        var str = JSON.parse(JSON.stringify(response));
                        var result = str.Result;
                        console.log("123", str.Result);
                        console.log("len", str.Result.SensorID);
                        var temp = (result.CurrentReading).split(" ");
                        var Battery = result.BatteryLevel;
                        var Signal = result.SignalStrength;
                        var Alerts = result.AlertsActive;
                        var Sensorname = result.SensorName;
                        var SensorId = result.SensorID;
                        var temp1 = (result.CurrentReading).split("%")
                        var finaltemp = temp1[0];
                        var datadate = (result.LastCommunicationDate).split("/");
                        var datadate1 = datadate[1];
                        var datedata2 = datadate1.split("Date");
                        var milisec = datedata2[1].split(/[()]+/);
                        console.log('milisec1111--' + milisec);
                        var millisecoundDate = parseInt(milisec[1]);
                        console.log('millisecoundDate1111--' + millisecoundDate);
                        var currentDate = new Date(millisecoundDate).toUTCString();
                        console.log('currentDate11111--' + currentDate);
                        var Nextdatadate = (result.NextCommunicationDate).split("/");
                        var Nextdatadate1 = Nextdatadate[1];
                        var Nextdatedata2 = Nextdatadate1.split("Date");
                        var Nextmilisec = Nextdatedata2[1].split(/[()]+/);
                        var NextmillisecoundDate = parseInt(Nextmilisec[1]);
                        var NextCommunicationDate = new Date(NextmillisecoundDate).toUTCString();
                        //*************************
                        var str = currentDate;
                        var res = str.substring(0, 17);
                        var res1 = str.substring(17, 30);
                        var newdate = new Date(currentDate);
                        var options = {
                            weekday: "long",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                        };
                        var ActualDate1 = newdate.toLocaleTimeString(options);
                        var JSONData = {};;
                        JSONData.Date = currentDate;
                        JSONData.UtcDate = millisecoundDate;
                        JSONData.NextDate = NextCommunicationDate;
                        JSONData.Temperature = temp[0];
                        //JSONData.chartdata= finaltemp;
                        JSONData.Time = ActualDate1;
                        JSONData.Chartdate = res;
                        JSONData.Charttime = res1;
                        JSONData.battery = Battery;
                        JSONData.signal = Signal;
                        JSONData.sensorname = Sensorname;
                        JSONData.sensorid = SensorId;
                        JSONData.NextUtcDate = NextmillisecoundDate;
                        var viewData = {};
                        viewData.EntityName = "PulseCounterData";
                        viewData.JSONData = JSONData;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/Pulseinsert.xsjs",
                            async: false,
                            data: JSON.stringify(viewData),
                            success: function(data) {
                                ServerResponse.setText(data);
                                getpulsedata();
                            }
                        });
                        var viewDataHistory = {};
                        viewDataHistory.EntityName = "PulseCounterDataHistory";
                        viewDataHistory.JSONData = JSONData;
                        viewDataHistory.schemaName = schemaPackName;
                        viewDataHistory.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/PulseinsertHistory.xsjs",
                            async: false,
                            data: JSON.stringify(viewDataHistory),
                            success: function(data) {
                                ServerResponse.setText(data);
                                //getpulsedata();
                            }
                        });
                    }
                });
            });
        }
        

        function Sensorload3() {
            $.ajax({
                url: 'https://www.imonnit.com/json/GetAuthToken',
                data: {
                    username: 'Ravi',
                    password: 'Atachi123'
                },
                dataType: 'jsonp',
            }).done(function(results) {
                $.ajax({
                    type: "GET",
                    url: "https://www.imonnit.com/json/SensorGet/UmF2aTpBdGFjaGkxMjM=?sensorID=165841",
                    success: function(response) {
                        var str = JSON.parse(JSON.stringify(response));
                        var result = str.Result;
                        console.log("123", str.Result);
                        console.log("len", str.Result.SensorID);
                        var temp = result.CurrentReading;
                        var Battery = result.BatteryLevel;
                        var Signal = result.SignalStrength;
                        var Alerts = result.AlertsActive;
                        var Sensorname = result.SensorName;
                        var SensorId = result.SensorID;
                        var temp1 = (result.CurrentReading).split("%")
                        var finaltemp = temp1[0];
                        var datadate = (result.LastCommunicationDate).split("/");
                        var datadate1 = datadate[1];
                        var datedata2 = datadate1.split("Date");
                        var milisec = datedata2[1].split(/[()]+/);
                        var millisecoundDate = parseInt(milisec[1]);
                        var currentDate = new Date(millisecoundDate).toUTCString();
                        var Nextdatadate = (result.NextCommunicationDate).split("/");
                        var Nextdatadate1 = Nextdatadate[1];
                        var Nextdatedata2 = Nextdatadate1.split("Date");
                        var Nextmilisec = Nextdatedata2[1].split(/[()]+/);
                        var NextmillisecoundDate = parseInt(Nextmilisec[1]);
                        var NextCommunicationDate = new Date(NextmillisecoundDate).toUTCString();
                        //*************************
                        var str = currentDate;
                        var res = str.substring(0, 17);
                        var res1 = str.substring(17, 30);
                        var newdate = new Date(currentDate);
                        //********************
                        // var date = new Date(Date.UTC(2013, 1, 1, 14, 0, 0));
                        var options = {
                            weekday: "long",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                        };
                        var ActualDate1 = newdate.toLocaleTimeString(options);
                        var JSONData = {};
                        JSONData.Date = currentDate;
                        JSONData.UtcDate = currentDate;
                        JSONData.NextDate = NextCommunicationDate;
                        // alert(NextCommunicationDate);
                        JSONData.Temperature = temp;
                        JSONData.chartdata = finaltemp;
                        JSONData.Time = ActualDate1;
                        JSONData.Chartdate = res;
                        JSONData.Charttime = res1;
                        JSONData.battery = Battery;
                        JSONData.signal = Signal;
                        JSONData.sensorname = Sensorname;
                        JSONData.sensorid = SensorId;
                        JSONData.NextUtcDate = NextCommunicationDate;
                        var viewData = {};
                        viewData.EntityName = "ElectricityData";
                        viewData.JSONData = JSONData;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/Electricityinsert.xsjs",
                            data: JSON.stringify(viewData),
                            //beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
                            success: function(data) {
                                ServerResponse.setText(data);
                                getEnergydata();
                            }
                        });
                    }
                });
            });
        }
        PulseCounterDataTable = new sap.ui.table.DataTable({
            title: "Product Count Sensor Data",
            visibleRowCount: 5,
            width: "600px",
            height: '250px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        PulseCounterDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "S.NO"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "IndexValue"),
            sortProperty: "IndexValue",
            filterProperty: "IndexValue"
        }));
        PulseCounterDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Date"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "UtcDate"),
            sortProperty: "UtcDate",
            filterProperty: "UtcDate"
        }));
        PulseCounterDataTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Product Count"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Temperature"),
            sortProperty: "Temperature",
            filterProperty: "Temperature"
        }));
        PulseTableModel = new sap.ui.model.json.JSONModel();
        getpulsedata();

        function getpulsedata() {
            var viewData = {};
            viewData.EntityName = "PulseCounterData";
            viewData.OrderBy = [{
                ColumnName: "IndexValue",
                Desc: true
            }];
            viewData.Limit = 24;
            viewData.TimeZone = [{
                ColumnName: "UtcDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService1.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    console.log("Tabledata--", data);
                    PulseTableModel.setData({
                        pulseTableValues: data
                    });
                    PulseCounterDataTable.setModel(PulseTableModel);
                    PulseCounterDataTable.bindRows("/pulseTableValues");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        EnergyDataTable = new sap.ui.table.DataTable({
            title: "Energy Sensor Data",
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
            template: new sap.ui.commons.TextField().bindProperty("value", "Temperature"),
            sortProperty: "Temperature",
            filterProperty: "Temperature"
        }));
        EnergyTableModel = new sap.ui.model.json.JSONModel();
        getEnergydata();

        function getEnergydata() {
            var viewData = {};
            viewData.EntityName = "ElectricityData";
            viewData.OrderBy = [{
                ColumnName: "IndexValue",
                Desc: true
            }];
            viewData.Limit = 24;
            viewData.TimeZone = [{
                ColumnName: "UtcDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService1.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    //for(var i=0;i<data.length;i=5) {
                    console.log("Tabledata--", data);
                    EnergyTableModel.setData({
                        EnergyTableValues: data
                    });
                    EnergyDataTable.setModel(EnergyTableModel);
                    EnergyDataTable.bindRows("/EnergyTableValues");
                    //}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //TextMain.createRow(imageCell1,MainTextView,imageCell);
        TextMain.createRow(imageCell1, MainTextView, imageCell);
        subTextMain.createRow(" ", ServerResponse, " ");
        layout.createRow("");
        serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC1.setColSpan(10);
        serverResponseMLC1.addContent(TextMain);
        layout.createRow(serverResponseMLC1);
        layout.createRow("");
        layout.createRow("");
        layout.createRow(sensorDCSButton2, sensorDCSButton1, " ", sensorDCSButton3, " ");
        layout.createRow("");
        layout.createRow("");
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(subTextMain);
        layout.createRow(serverResponseMLC);
        layout.createRow("");
        layout.createRow("");
        layout.createRow("");
        EnergyTableDT = new sap.ui.commons.layout.MatrixLayoutCell();
        EnergyTableDT.setColSpan(8);
        EnergyTableDT.addContent(PulseCounterDataTable);
        layout.createRow("", EnergyTableDT);
        layout.createRow("");
        layout.createRow("");
        PulseCounterTableDT = new sap.ui.commons.layout.MatrixLayoutCell();
        PulseCounterTableDT.setColSpan(8);
        PulseCounterTableDT.addContent(EnergyDataTable);
        layout.createRow("", PulseCounterTableDT);
        layout.createRow("");
        return layout;
    }
});