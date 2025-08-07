sap.ui.jsview("com.atachi.base.shopfloor.EquipmentReport", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.EquipmentReport";
    },
    createContent: function(oController) {
        var data = {
            dataValue: new Date(),
            dataValue1: new Date()
        };
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        var wipPrint = null;
        var startDateRtn = '';
        var endDateRtn = '';
        var shiftLabel = new sap.ui.commons.Label({
            text: "Select Shift:",
            labelFor: "shiftDropbox1"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var shiftDropBox1 = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        shiftDropBox1.clearHistory();
        shiftDropBox1.setPlaceholder("Select Shift");
        var oItem4 = new sap.ui.core.ListItem();
        oItem4.setText("Shift A");
        shiftDropBox1.addItem(oItem4);
        var oItem5 = new sap.ui.core.ListItem();
        oItem5.setText("Shift B");
        shiftDropBox1.addItem(oItem5);
        var oItem6 = new sap.ui.core.ListItem();
        oItem6.setText("Shift C");
        shiftDropBox1.addItem(oItem6);
        var unitLabel = new sap.ui.commons.Label({
            text: "Select ProductionLine:",
            labelFor: "unitDropbox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var unitDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        unitDropBox.setPlaceholder("Select ProductionLine");
        var oItem1 = new sap.ui.core.ListItem();
        oItem1.setText("Line 1");
        unitDropBox.addItem(oItem1);
        var oItem1 = new sap.ui.core.ListItem();
        oItem1.setText("Line 2");
        unitDropBox.addItem(oItem1);
        var startDateLabel = new sap.ui.commons.Label({
            text: "From Date:",
            labelFor: "startDateDropBox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var startDateDropBox = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dataValue1",
                readonly: "true",
                type: new sap.ui.model.type.Date({ pattern: "MMM dd, yyyy", strictParsing: true })
            }
        }).setTooltip("Select Date");
        var toDateLabel = new sap.ui.commons.Label({
            text: "To Date:",
            labelFor: "toDateDropBox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var toDateDropBox = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dataValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({ pattern: "MMM dd, yyyy", strictParsing: true })
            }
        }).setTooltip("Select Date");
        var getReportbetweenButton = new sap.ui.commons.Button({
            text: "Get Report",
            press: function(evt) {
                console.log(toDateDropBox.getValue());
                dateByCall();
                if (validFromDate()) {
                    if (verifyInputField()) {
                        getReportBetDates();
                    }
                }
            }
        });
        var printButton = new sap.ui.commons.Button({
            text: "Print",
            press: function() {
                var shift = shiftDropBox1.getValue();
                var unit = unitDropBox.getValue();
                var fromDate = startDateDropBox.getValue();
                var toDate = toDateDropBox.getValue();
                var wipData = wipPrint;
                var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                winprint = window.open("", "NGIMES", sOption);
                winprint.document.write("<html>");
                winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
                winprint.document.write("</head>");
                winprint.document.write("<body>");
                winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
                winprint.document.write('<center><h2 style="font-family:Arial;">----PRODUCTION REPORT----</h2></center>');
                winprint.document.write("<table ><tr><td><b>  Level </b>  </td><td>:" + unit + "</td></tr></table>");
                winprint.document.write("<table ><tr><td><b>  Shift   </b></td><td>:" + shift + "</td></tr></table>");
                winprint.document.write("<table ><tr><td><b> From Date </b></td><td>:" + fromDate + "</td></tr></table>");
                winprint.document.write("<table ><tr><td><b>  To Date </b> </td><td>:" + toDate + "</td></tr></table>");
                //*********Start  PRODUCTION REPORT Print**************//*  
                var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>M/c Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Perform Specs</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AVG. Wt In gms</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>No.of Cavities Planned</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>No. of Cavities Actual</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Cycle Time In Secs</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PSC</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PP in Kgs</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ASC</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>AP In Kgs</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Physical Weights A</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Physical Weights B</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Physical Weights R</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Physical Weights L</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>R% STD 2%</th>" +
                    "</tr>";
                for (var windex = 0; windex < wipData.length; windex++) {
                    table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].Equipmentname) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PerformSpecks) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].AVGWt) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].NoOfCavitiesPlannned) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].NoOfCavitiesActual) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].CycteTimeinSec) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PSC) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PP) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].ASC) + '</td>';
                    table1 += "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].AP) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PhysicalWeightsA) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PhysicalWeightsB) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PhysicalWeightsR) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].PhysicalWeightsL) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (wipData[windex].NR) + '</td>' + '</tr>';
                }
                winprint.document.write('</table><br><br>');
                winprint.document.write(table1);
                winprint.document.write('</body></html>');
                winprint.window.stop();
            }
        });
        var sopItemCols = {
            "cols": [{
                "ColumnName": "Equipment Name",
                "BindingAttribute": "Equipmentname",
                "width": "175px"
            }, {
                "ColumnName": "Perform Specs",
                "BindingAttribute": "PerformSpecks",
                "width": "175px"
            }, {
                "ColumnName": "AVG. Wt In gms",
                "BindingAttribute": "AVGWt",
                "width": "175px"
            }, {
                "ColumnName": "No.of Cavities Planned",
                "BindingAttribute": "NoOfCavitiesPlannned",
                "width": "175px"
            }, {
                "ColumnName": "No.of Cavities Actual",
                "BindingAttribute": "NoOfCavitiesActual",
                "width": "175px"
            }, {
                "ColumnName": "Cycle Time In Secs",
                "BindingAttribute": "CycteTimeinSec",
                "width": "175px"
            }, {
                "ColumnName": "PSC",
                "BindingAttribute": "PSC",
                "width": "175px"
            }, {
                "ColumnName": "PP in Kgs",
                "BindingAttribute": "PP",
                "width": "175px"
            }, {
                "ColumnName": "ASC",
                "BindingAttribute": "ASC",
                "width": "175px"
            }, {
                "ColumnName": "AP in Kgs",
                "BindingAttribute": "AP",
                "width": "175px"
            }, {
                "ColumnName": "PhysicalWeightsA",
                "BindingAttribute": "PhysicalWeightsA",
                "width": "175px"
            }, {
                "ColumnName": "PhysicalWeightsB",
                "BindingAttribute": "PhysicalWeightsB",
                "width": "175px"
            }, {
                "ColumnName": "PhysicalWeightsR",
                "BindingAttribute": "PhysicalWeightsR",
                "width": "175px"
            }, {
                "ColumnName": "PhysicalWeightsL",
                "BindingAttribute": "PhysicalWeightsL",
                "width": "175px"
            }, {
                "ColumnName": "R % STD %",
                "BindingAttribute": "NR",
                "width": "175px"
            }]
        };
        var sopTable = new sap.ui.table.DataTable({
            title: "PRODUCTION REPORT",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "Equipment Name" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Equipment Name"),
            sortProperty: "Equipment Name",
            filterProperty: "Equipment Name"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "Perform Specs" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Perform Specs"),
            sortProperty: "Perform Specs",
            filterProperty: "Perform Specs"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "AVG. Wt In gms" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "AVG. Wt In gms"),
            sortProperty: "AVG. Wt In gms",
            filterProperty: "AVG. Wt In gms"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "No.of Cavities Planned" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "No.of Cavities Planned"),
            sortProperty: "No.of Cavities Planned",
            filterProperty: "No.of Cavities Planned"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "No.of Cavities Actual" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "No.of Cavities Actual"),
            sortProperty: "No.of Cavities Actual",
            filterProperty: "No.of Cavities Actual"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "Cycle Time In Secs" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Cycle Time In Secs"),
            sortProperty: "Cycle Time In Secs",
            filterProperty: "Cycle Time In Secs"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "PSC" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "PSC"),
            sortProperty: "PSC",
            filterProperty: "PSC"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "PP in Kgs" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "PP in Kgs"),
            sortProperty: "PP in Kgs",
            filterProperty: "PP in Kgs"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "ASC" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "ASC"),
            sortProperty: "ASC",
            filterProperty: "ASC"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "AP in Kgs" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "AP in Kgs"),
            sortProperty: "AP in Kgs",
            filterProperty: "AP in Kgs"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "PhysicalWeightsA" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "PhysicalWeightsA"),
            sortProperty: "PhysicalWeightsA",
            filterProperty: "PhysicalWeightsA"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "PhysicalWeightsB" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "PhysicalWeightsB"),
            sortProperty: "PhysicalWeightsB",
            filterProperty: "PhysicalWeightsB"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "PhysicalWeightsR" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "PhysicalWeightsR"),
            sortProperty: "PhysicalWeightsR",
            filterProperty: "PhysicalWeightsR"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "PhysicalWeightsL" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "PhysicalWeightsL"),
            sortProperty: "PhysicalWeightsL",
            filterProperty: "PhysicalWeightsL"
        }));
        sopTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({ text: "R % STD %" }),
            template: new sap.ui.commons.TextField().bindProperty("value", "R % STD %"),
            sortProperty: "R % STD %",
            filterProperty: "R % STD %"
        }));
        var sopModel = new sap.ui.model.json.JSONModel();

        function dateByCall() {
            var startDate = "";
            var endDate = "";
            startDate = startDateDropBox.getValue();
            console.log("startDate is......" + startDate);
            endDate = toDateDropBox.getValue();
            console.log("endDate is......." + endDate);
            console.log("startdate in dateByCall", startDate);
            console.log("enddate in dateByCall", endDate);
            startDateRtn = '';
            endDateRtn = '';
            startDateRtn = startDate;
            endDateRtn = endDate;
            console.log("after startdate", startDateRtn);
            console.log("after enddate", endDateRtn);
        }

        function getReportBetDates() {
            sopTable.unbindAggregation();
            sopTable.clearSelection();
            var sopData = {};
            sopData.EntityName = "DataCollectionSetLog";
            sopData.startDateRtn = startDateRtn;
            sopData.endDateRtn = endDateRtn;
            sopData.shift = shiftDropBox1.getValue();
            sopData.unit = unitDropBox.getValue();
            sopData.Projection = {
                Equipmentname: true,
                PerformSpecks: true,
                AVGWt: true,
                NoOfCavitiesPlannned: true,
                NoOfCavitiesActual: true,
                CycteTimeinSec: true,
                PSC: true,
                PP: true,
                ASC: true,
                AP: true,
                PhysicalWeightsA: true,
                PhysicalWeightsB: true,
                PhysicalWeightsR: true,
                PhysicalWeightsL: true,
                NR: true,
            };
            console.log("shift isssssss" + shiftDropBox1.getValue());
            console.log("unit isssssssss" + unitDropBox.getValue())
            console.log('startDateRtn: ', startDateRtn);
            console.log('endDateRtn: ', endDateRtn);
            sopData.schemaName = schemaPackName;
            sopData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/GetEquipmentReportBetweenDates.xsjs",
                contentType: "application/json",
                data: JSON.stringify(sopData),
                dataType: "json",
                async: false,
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(Data) {
                    wipPrint = Data;
                    sopModel.setData({
                        rows: Data,
                        sopItemCols: sopItemCols
                    });
                    console.log('Checking data ', Data);
                    sopTable.setModel(sopModel);
                    sopTable.bindAggregation("columns", "/sopItemCols/cols", function(sId, oContext) {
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
                }
            });
        }

        function verifyInputField() {
            var specificationFlag = true;
            var currentdate = new Date();
            if (startDateDropBox.getValue() != null && startDateDropBox.getValue() != undefined && startDateDropBox.getValue() != '' && toDateDropBox.getValue() != null && toDateDropBox.getValue() != undefined && toDateDropBox.getValue() != '') {
                var startday = startDateDropBox.getValue().split(" ");
                var sday = startday[1].split(",");
                var startMonthVal = startday[0];
                var startdayVal = sday[0];
                var startYearVal = startday[2];
                console.log("startMonthVal-", startMonthVal);
                console.log("startdayVal-", startdayVal);
                console.log("startYearVal-", startYearVal);
                var endday = toDateDropBox.getValue().split(" ");
                var eday = endday[1].split(",");
                var endMonthVal = endday[0];
                var enddayVal = eday[0];
                var endYearVal = endday[2];
                console.log("endMonthVal-", endMonthVal);
                console.log("enddayVal-", enddayVal);
                console.log("endYearVal-", endYearVal);
                if (startYearVal <= endYearVal) {
                    if (findMonthVal(startMonthVal) <= findMonthVal(endMonthVal)) {
                        if (startdayVal <= enddayVal) {
                            return true;
                        } else {
                            mbox("ERROR", "Date", "Invalid  Date Selection");
                            return false;
                        }
                    } else {
                        mbox("ERROR", "Date", "Invalid  Date Selection");
                        return false;
                    }
                } else {
                    mbox("ERROR", "Date", "Invalid  Date Selection");
                    return false;
                }
            } else {
                return true;
            }
        }

        function findMonthVal(MonthVal) {
            var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            for (var i = 0; i < monthNames.length; i++) {
                if (MonthVal == monthNames[i]) {
                    return i;
                }
            }
        }

        function validFromDate() {
            var currentDate = new Date();
            var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            console.log("currentdate-", currentDate);
            var month = monthNames[currentDate.getMonth()];
            var day = currentDate.getDate();
            var year = currentDate.getFullYear();
            var date = month + ' ' + day + ', ' + year;
            console.log("date is......" + date);
            var selecteddate = startDateDropBox.getValue();
            var currentDate = new Date(date);
            console.log("currentDate is........." + currentDate);
            var newdate = new Date(selecteddate);
            console.log("selectedDate is........." + newdate);
            if (newdate > currentDate) {
                mbox("ERROR", "From Date", "Invalid From Date Selection");
                return false;
            } else {
                return true;
            }
        }
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['150px', '150px', '130px', '130px', '130px', '130px', '130px', '130px']
        });
        var sopMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        layoutUnit.createRow(unitLabel, unitDropBox)
        layoutUnit.createRow(shiftLabel, shiftDropBox1);
        layoutUnit.createRow(startDateLabel, startDateDropBox, toDateLabel, toDateDropBox);
        layoutUnit.createRow(getReportbetweenButton, printButton);
        sopMLC.addContent(sopTable);
        sopMLC.setColSpan(10);
        layoutUnit.createRow(sopMLC);
        return layoutUnit;
    }
});