sap.ui.jsview("com.atachi.base.shopfloor.Bottle Inspection Report", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Bottle Inspection Report";
    },
    createContent: function(oController) {
    	
    	//var refreshIntervalId = setInterval(callLoad, 5000);
    	//scope.clearInterval(refreshIntervalId);
    	
        var StartDate = "";
        var endDate = "";
        var statusDropbox = "";
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1085px',
            columns: 4,
            widths: ['175px', '175px', '175px', '175px']
        });
        var TextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['300px', '530px', '240px'],
        });
        var Datedisplay = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['260px', '70px', '150px', '110px', '200px', '130px']
        });
        var Countdisplay = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['260px', '200px', '160px', '200px', '250px']
        });
        var Tablelayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['150px', '770px', '150px']
        });
        var tableMLC = new sap.ui.commons.layout.MatrixLayoutCell({
            width: '1070px',
            widths: ['200px', '670px', '200px']
        });
        var sopTable = new sap.ui.table.DataTable({
            title: "Bottle Inspection History",
            visibleRowCount: 7,
            width: '700px',
            height: '600px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        tableMLC.addContent(sopTable);
        sopTable.setVisible(false);
        var heading = new sap.ui.commons.TextView({
            text: "BOTTLE INSPECTION REPORT",
            wrapping: false,
            textAlign: sap.ui.core.TextAlign.Center,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablemainSmall23-text");
        var imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg1 = new sap.ui.commons.Image({});
       // oImg1.setSrc("images/Pepsimodifiedlogo2.png");
        oImg1.setSrc("images/CC.png");
        imageCell1.removeAllContent();
        imageCell1.addContent(oImg1);
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg = new sap.ui.commons.Image({});
        oImg.setSrc("images/logo1234.png");
        imageCell.removeAllContent();
        imageCell.addContent(oImg);
        var data = {
            dataValue: new Date(),
            dataValue1: new Date()
        };
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        var startDateLabel = new sap.ui.commons.Label({
            text: "From Date:",
            labelFor: "startDateDropBox"
        });
       var dates = new Date();
       dates.setHours(00);
       dates.setMinutes(00);
       dates.setSeconds(00);
        var startDateDropBox = new sap.m.DateTimeInput({
            type: "DateTime",
            layoutData: new sap.ui.layout.GridData({
                linebreak: false,
                span: "L6 M6 S6"
            }),
            dateValue: new Date(dates),
            valueFormat: "dd/MM/yyyy HH:mm:ss",
            visible: true,
            displayFormat: "dd/MM/yyyy HH:mm:ss"
        });
        var toDateLabel = new sap.ui.commons.Label({
            text: "To Date:",
            labelFor: "toDateDropBox"
        });
        var toDateDropBox = new sap.m.DateTimeInput({
            type: "DateTime",
            layoutData: new sap.ui.layout.GridData({
                linebreak: false,
                span: "L6 M6 S6"
            }),
            dateValue: new Date(),
            valueFormat: "dd/MM/yyyy HH:mm:ss",
            visible: true,
            displayFormat: "dd/MM/yyyy HH:mm:ss"
        });
        var StatusLabel = new sap.ui.commons.Label({
            text: "Status:",
            labelFor: "statusDropbox"
        });
        var statusDropbox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 3
        });
        statusDropbox.clearHistory();
        var oItem1 = new sap.ui.core.ListItem();
        oItem1.setText("PASS & FAIL");
        statusDropbox.addItem(oItem1);
        var oItem2 = new sap.ui.core.ListItem();
        oItem2.setText("PASS");
        statusDropbox.addItem(oItem2);
        var oItem3 = new sap.ui.core.ListItem();
        oItem3.setText("FAIL");
        statusDropbox.addItem(oItem3);
        
        var Dummybutton11= new sap.ui.commons.Button({
            width: '5px',
            height: '55px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var getReportbetweenButton = new sap.ui.commons.Button({
            text: "Get Report",
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '70px',
            height: '25px',
            press: function() {
                sopTable.setVisible(true);
                getReportBetDates();
            }
        }).addStyleClass("bottlereport");
        var sopModel = new sap.ui.model.json.JSONModel();

        function getReportBetDates() {
            if (validFromDate()) {
                StartDate = startDateDropBox.getValue();
                endDate = toDateDropBox.getValue();
                Status = statusDropbox.getValue();
                sopTable.unbindAggregation();
                sopTable.clearSelection();
                var sopData = {};
                sopData.EntityName = "Pepsi";
                sopData.StartDate = StartDate;
                sopData.endDate = endDate;
                sopData.Status = Status;
                sopData.Projection = {
                    IndexValue: true,
                    Status: true,
                    Date: true,
                };
                sopData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                sopData.schemaName = schemaPackName;
                sopData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/GetPepsiReportBetweenDates.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(sopData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(Data) {
                        dataArray = [];
                        for (i = 0; i < Data.length; i++) {
                            dataObj = {};
                            console.log("Maniteja" + Data[i].Date);
                            var date = Data[i].Date.split(" ")[0]
                            var time = Data[i].Date.split(" ")[1];
                            var hours = time.split(":")[0];
                            var minutes = time.split(":")[1];
                            var ampm = hours >= 12 ? 'pm' : 'am';
                            hours = hours % 12;
                            hours = hours ? hours : 12; // the hour '0' should be '12'
                            minutes = minutes < 10 ? '0' + minutes : minutes;
                            var strTime1 = hours + ':' + minutes + ' ' + ampm;
                            console.log("Manitejaaaaaaaaaaaaaaaaaa" + strTime1);
                            dataObj.Date2 = date;
                            dataObj.Time = strTime1;
                            dataObj.status = Data[i].Status;
                            dataObj.IndexValue = Data[i].IndexValue;
                            dataArray.push(dataObj);
                        }
                        sopModel.setData({
                            rows: dataArray,
                            bbCols: bbCols
                        });
                        console.log('Checking data ', Data);
                        sopTable.setModel(sopModel);
                        sopTable.bindAggregation("columns", "/bbCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        sopTable.bindRows("/rows");
                        callLoad();
                    }
                });
            }
        }
        var TotalCount = new sap.ui.commons.Label({
            text: "",
        });
        TotalCount.setText("Total Count is: 0");
        TotalCount.setDesign(sap.ui.commons.LabelDesign.Bold);
        TotalCount.addStyleClass("lablesubred-text");
        var passCount = new sap.ui.commons.Label({
            text: "",
        });
        passCount.setText("Pass Count is: 0 ");
        passCount.setDesign(sap.ui.commons.LabelDesign.Bold);
        passCount.addStyleClass("lablesub-text");
        var failCount = new sap.ui.commons.Label({
            text: "",
        });
        failCount.setText("Fail Count is: 0");
        failCount.setDesign(sap.ui.commons.LabelDesign.Bold);
        failCount.addStyleClass("lablesubred-text");
        TextMain.createRow(imageCell, heading, imageCell1);
        TextMain.createRow(" ");
        Datedisplay.createRow(" ");
        Datedisplay.createRow(" ", startDateLabel, startDateDropBox, " ", TotalCount, " ");
        Datedisplay.createRow(" ");
        Datedisplay.createRow(" ", toDateLabel, toDateDropBox, " ", passCount, " ");
        Datedisplay.createRow(" ");
        Datedisplay.createRow(" ", StatusLabel, statusDropbox, " ", failCount, " ");
        Datedisplay.createRow(" ");
        Countdisplay.createRow(Dummybutton11, getReportbetweenButton, " ", " ", " ", " ", " ");
        Countdisplay.createRow(" ");
        Tablelayout.createRow(" ");
        Tablelayout.createRow(" ", sopTable, " ");
        Tablelayout.createRow(" ");
        Tablelayout.createRow(" ");
        var bbCols = {
            "cols": [{
                "ColumnName": "IndexValue",
                "BindingAttribute": "IndexValue",
                "width": "75px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "status",
                "width": "100px"
            }, {
                "ColumnName": "Date",
                "BindingAttribute": "Date2",
                "width": "120px"
            }, {
                "ColumnName": "Time",
                "BindingAttribute": "Time",
                "width": "120px"
            }]
        };
        var passCnt = 0;
        var failCnt = 0;

        function callLoad() {
            passCnt = 0;
            failCnt = 0;
            var Status = statusDropbox.getValue();
            if (Status == "PASS") {
                failCount.setVisible(false);
                passCount.setVisible(true);
                getPassCount();
                TotalCount.setVisible(false);
            } else if (Status == "FAIL") {
                passCount.setVisible(false);
                failCount.setVisible(true);
                getFailCount();
                TotalCount.setVisible(false);
            } else {
            	passCount.setVisible(true);
                failCount.setVisible(true);
                TotalCount.setVisible(true);
                getPassCount();
                getFailCount();
                TotalCount.setText("Total Count is: " + (parseInt(passCnt) + parseInt(failCnt)));
            }
        }

        function getPassCount() {
            var StartDate = startDateDropBox.getValue();
            var endDate = toDateDropBox.getValue();
            var viewData = {};
            viewData.EntityName = "Pepsi";
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.status = "PASS";
            viewData.flag = "dates";
            viewData.strtDate = StartDate;
            viewData.endDate = endDate;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/pepsi.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(respo) {
                    console.log(respo);
                    passCount.setText("Pass Count is: " + passCnt);
                    if (respo.length > 0) {
                        passCount.setText("Pass Count is: " + respo[0]["count"]);
                        passCnt = parseInt(respo[0]["count"]);
                    }
                }
            });
        }

        function getFailCount() {
            var StartDate = startDateDropBox.getValue();
            var endDate = toDateDropBox.getValue();
            var viewData = {};
            viewData.EntityName = "Pepsi";
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.status = "FAIL";
            viewData.flag = "dates";
            viewData.strtDate = StartDate;
            viewData.endDate = endDate;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/pepsi.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(respo) {
                    console.log(respo);
                    failCount.setText("Fail Count is: " + failCnt);
                    if (respo.length > 0) {
                        failCount.setText("Fail Count is: " + respo[0]["count"]);
                        failCnt = parseInt(respo[0]["count"]);
                    }
                }
            });
        }

        function validFromDate() {
            var todayDate = new Date();
            var selectefrmddate = startDateDropBox.getValue();
            var dateArray = selectefrmddate.split(" ");
            var year = dateArray[0].split("/")[2];
            var month = dateArray[0].split("/")[1];
            var day = dateArray[0].split("/")[0];
            var hours = dateArray[1].split(":")[0];
            var minutes = dateArray[1].split(":")[1];
            var seconds = dateArray[1].split(":")[2];
            var milliseconds = '0';
            selectefrmddate = new Date(year, month - 1, day, hours, minutes, seconds, milliseconds);
            var SelectedfromDate = new Date(selectefrmddate.toUTCString());
            var selectedtodate = toDateDropBox.getValue();
            var dateArray1 = selectedtodate.split(" ");
            var year = dateArray1[0].split("/")[2];
            var month = dateArray1[0].split("/")[1];
            var day = dateArray1[0].split("/")[0];
            var hours = dateArray1[1].split(":")[0];
            var minutes = dateArray1[1].split(":")[1];
            var seconds = dateArray1[1].split(":")[2];
            var milliseconds = '0';
            selectetodate = new Date(year, month - 1, day, hours, minutes, seconds, milliseconds);
            var SelectedtooDate = new Date(selectetodate.toUTCString());
            if (SelectedfromDate > todayDate) {
                startDateDropBox.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "From Date&Time", "From Date&Time should be not Graterthan Today's Date&Time");
                return false;
            } else if (SelectedtooDate > todayDate) {
                toDateDropBox.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "To Date&Time", "Too Date&Time should be not Graterthan Today's Date&Time");
                return false;
            } else if (SelectedfromDate > SelectedtooDate) {
                toDateDropBox.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "To Date&Time", "Too Date&Time should be Graterthan From Date&Time");
                return false;
            } else {
                return true;
            }
        }
        var innerLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
        innerLayoutcell.setColSpan(5);
        var mainconsumptionPanel = new sap.ui.commons.Panel();
        mainconsumptionPanel.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '300%'
        }));
        mainconsumptionPanel.addContent(TextMain);
        mainconsumptionPanel.addContent(Datedisplay);
        mainconsumptionPanel.addContent(Countdisplay);
        mainconsumptionPanel.addContent(Tablelayout);
        innerLayoutcell.addContent(mainconsumptionPanel);
        layoutUnit.createRow(innerLayoutcell);
        return layoutUnit;
    }
});