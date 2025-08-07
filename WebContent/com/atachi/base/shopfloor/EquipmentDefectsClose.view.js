sap.ui.jsview("com.atachi.base.shopfloor.EquipmentDefectsClose", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.EquipmentDefectsClose";
    },
    createContent: function(oController) {
        console.log('Screen: EquipmentDefectsClose');
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        serverResponse.setText("Please Configure Buttons from Configuration Operation.");
        var reasonCDGrparr = null;
        var EquipmentPrint = null;
        var equipmentDefectsTable = new sap.ui.table.DataTable({
            width: '1050px',
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var equipmentDefectsModel = new sap.ui.model.json.JSONModel();
        var equipmentDefectsCols = {
            "colls": [{
                "ColumnName": "Equipment Name",
                "BindingAttribute": "EquipmentName"
            }, {
                "ColumnName": "ReasonCode Name",
                "BindingAttribute": "ReasonCodeName"
            }, {
                "ColumnName": "ReasonCode Description",
                "BindingAttribute": "ReasonCodeDesc"
            }, {
                "ColumnName": "Opened By",
                "BindingAttribute": "ApplicationUserID"
            }, {
                "ColumnName": "Open Time",
                "BindingAttribute": "OpenTime"
            }, {
                "ColumnName": "Closed By",
                "BindingAttribute": "ClosedUserID"
            }, {
                "ColumnName": "Close Time",
                "BindingAttribute": "CloseTime"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status"
            }, {
                "ColumnName": "Close Comments",
                "BindingAttribute": "Comments"
            }, {
                "ColumnName": "Age Of the Defects(DD:HH:MIN)",
                "BindingAttribute": "DefectsAge"
            }]
        };
        var equipmentLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
            columns: 8,
            widths: ['180px', '180px', '180px', '180px', '180px', '100px', '100px', '100px']
        });
        var equipmentPanel = new sap.ui.commons.Panel({
            width: "1050px"
        });
        var equipmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
        equipmentCell.setColSpan(10);
        equipmentCell.addContent(equipmentPanel);
        var reasonCodeLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
            columns: 8,
            widths: ['180px', '160px', '120px', '130px', '120px', '120px', '80px', '100px']
        });
        var reasonCodePanel = new sap.ui.commons.Panel({
            width: "1050px"
        });
        var equipmentDefectsLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1050px',
            columns: 8,
            widths: ['180px', '160px', '120px', '130px', '120px', '120px', '80px', '100px']
        });
        var equipmentDefectsPanel = new sap.ui.commons.Panel({
            width: "1050px"
        });
        var selectedEquipment = null;
        var selectedReasonCode = null;
        var equipmentButton = null;
        equipmentButton = [];
        var reasonCodeButton = null;
        reasonCodeButton = [];
        var equipmentDefectsButton = null;
        equipmentDefectsButton = [];
        var notifiedTo = new sap.ui.commons.Label({
            text: "Notification will Send To:",
            labelFor: "notifiedToTV",
        });
        var notifiedToTV = new sap.ui.commons.TextView();
        notifiedToTV.setText("kishore@atachisystems.com");
      
        var commentArea = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '350px'
        });
        var commentLabel = new sap.ui.commons.Label({
            text: "Comments: "
        });
        var closeNCR = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Close Defect",
            press: function() {
                if (commentArea.getValue() == null || commentArea.getValue() == '' || commentArea.getValue() == undefined) {
                    mbox("WARNING", "Comments", 'Comments Feild Should not be Empty.');
                } else {
                    var comments = commentArea.getValue();
                    CloseEquipmentReasonCode(selectedEquipment, selectedReasonCode, comments);
                    console.log('selectedEquipment--', selectedEquipment);
                    console.log('selectedReasonCode--', selectedReasonCode);
                    reasonCodeGroupBy();
                    getEquipmentname();
                    cancelButton.setEnabled(false);
                    saveButton.setEnabled(false);
                    for (var t = 0; t < equipmentDefectsButton.length; t++) {
                        equipmentDefectsButton[t].setEnabled(true)
                    }
                    for (var t = 0; t < reasonCodeButton.length; t++) {
                        equipmentDefectsButton[t].setEnabled(true)
                    }
                    commentArea.setValue("");
                    ncrDialog.close();
                    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
                    aUrl1 = aUrl1 + "flag=" + "post";
                    aUrl1 = aUrl1 + "&body=" + "Equipment Defect closed";
                    aUrl1 = aUrl1 + "&subject=" + "Equipment Defect closed";
                    aUrl1 = aUrl1 + "&toAddresList=" + "kishore@atachisystems.com";
                    aUrl1 = aUrl1 + "&fromAddress=" + "ngimes@atachisystems.com";
                    console.log("passing params as data::" + aUrl1);
                    $.ajax({
                        url: aUrl1,
                        method: 'POST',
                        success: function(myTxt) {
                            //alert(myTxt);
                            console.log(myTxt);
                            if (myTxt == "Email Sent") {
                                //alert("Email Sent success");
                            }
                        },
                        error: function(jqXHR, textStatus, errorThrown) {
                            if (jqXHR.responseText == undefined) {
                                console.log('undefined value from server');
                            } else {
                                console.log(jqXHR.responseText);
                            }
                        }
                    })

                }
            }
        });
        var ncrDialog = new sap.ui.commons.Dialog();
        ncrDialog.setKeepInWindow(true);
        ncrDialog.setWidth("530px");
        ncrDialog.setHeight("330px");
        ncrDialog.setTitle("Review / Close NCR");
        var saveButton = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
    
                // creating layout for dialog box.
                var ncrDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                    layoutFixed: true,
                    width: '500px',
                    columns: 2,
                    widths: ['150px', '350px']
                });
                ncrDialogLayout.createRow(notifiedTo, notifiedToTV);
                ncrDialogLayout.createRow(commentLabel, commentArea);
                ncrDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), closeNCR);
                ncrDialog.addContent(ncrDialogLayout);
                ncrDialog.open();
            }
        });
        var cancelButton = new sap.ui.commons.Button({
            text: "Cancel",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                for (var t = 0; t < equipmentDefectsButton.length; t++) {
                    equipmentDefectsButton[t].setEnabled(true);
                }
              
                disabled();
            }
        });

        function disabled() {
            saveButton.setEnabled(false);
            cancelButton.setEnabled(false);
        }
        reasonCodeGroupBy();
        getEquipmentname();
   
        function getEquipmentname() {
            equipmentLayout.removeAllRows();
            var viewData = {};
            viewData.EntityName = "EquipmentDefects";
            viewData.Condition = [{
                ColumnName: "Status",
                Value: "Open"
            }]
            viewData.Projection = {
                EquipmentName: true,
                ReasonCodeName: true
            };
            viewData.Projection = {
                EquipmentName: true,
                ReasonCodeName: true
            };
            viewData.TimeZone = [{
                ColumnName: "OpenTime"
            }, {
                ColumnName: "CloseTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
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
                success: function(data) {
                    console.log('equipmentDefectsButton.length: ', data.length);
                    console.log('equipmentDefectsButton arr: ', data);
                    if (equipmentDefectsButton.length > 0) {
                        console.log('Restting equip arry11');
                        equipmentDefectsButton = null;
                        equipmentDefectsButton = [];
                        equipmentDefectsButton.length = 0;
                    }
                    for (var i = 0; i < data.length; i++) {
                        if (i == 0) {
                            console.log('Restting equip arry 1234');
                            equipmentDefectsButton = null;
                            equipmentDefectsButton = [];
                            equipmentDefectsButton.length = 0;
                        }
                        console.log("Equipments: " + data[i].EquipmentName);
                        equipmentDefectsButton[i] = new sap.ui.commons.Button({
                            text: data[i].EquipmentName + '(' + data[i].ReasonCodeName + ')',
                            width: "170px",
                            height: "50px",
                            //checked: stringToBoolean("1")
                            press: selectedEquipmentName
                        });
                    }
                    if (equipmentDefectsButton.length > 0) {
                        console.log('Inside row create');
                        var equipLength = equipmentDefectsButton.length;
                        console.log('equipLength', equipLength);
                        var lengthvar = equipLength / 5;
                        console.log('lengthvar', lengthvar);
                        //var isff =isFloat(lengthvar);
                        lengthvar = parseInt(lengthvar);
                        console.log('afteeer lengthvar', lengthvar);
                        for (var j = 0; j < equipmentDefectsButton.length; j++) {
                            equipmentLayout.createRow(equipmentDefectsButton[j], equipmentDefectsButton[j + 1], equipmentDefectsButton[j + 2], equipmentDefectsButton[j + 3], equipmentDefectsButton[j + 4]);
                            j = j + 4;
                        }
                    }
                    //console.log('Testing float',isFloat(2.5));
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            equipmenDefects();
        }
        // Reason Codes function - start
        function getReasonCodename() {
            var viewData = {};
            viewData.EntityName = "ReasonCodes";
            viewData.Condition = [{
                ColumnName: "Category",
                Value: "EQUIPMENT MAINTENANCE"
            }]
            viewData.Projection = {
                ReasonCodesName: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                success: function(reasonCodearr) {
                    console.log('reasonCodeButton.length: ', reasonCodeButton.length);
                    if (reasonCodeButton.length > 0) {
                        console.log('Restting reasonCodeButton arry');
                        reasonCodeButton = null;
                        reasonCodeButton = [];
                        reasonCodeButton.length = 0;
                    }
                    reasonCodeLayout.removeAllRows();
                    for (var i = 0; i < reasonCodearr.length; i++) {
                        console.log("reasonCDGrparr.length : ", reasonCDGrparr.length);
                        console.log("reasonCodearr.length : ", reasonCodearr.length);
                        if (i < reasonCDGrparr.length) {
                            console.log("i val in : ", i);
                            console.log("Reason Codes : " + reasonCodearr[i].ReasonCodesName);
                            console.log("reasonCDGrparr rrr: " + reasonCDGrparr[i].ReasonCodeName);
                            console.log("reasonCDGrparr eeww: " + reasonCDGrparr[i].RCCNT);
                            reasonCodeButton[i] = new sap.ui.commons.Button({
                                text: reasonCDGrparr[i].ReasonCodeName + '(' + reasonCDGrparr[i].RCCNT + ')',
                                width: "170px",
                                height: "50px",
                                press: getReasonCode
                            });
                        } else {
                            console.log("Reason Codes else: " + reasonCodearr[i].ReasonCodesName);
                            console.log("reasonCDGrparr rrr else: ");
                            reasonCodeButton[i] = new sap.ui.commons.Button({
                                text: reasonCodearr[i].ReasonCodesName + '(0)',
                                width: "170px",
                                height: "50px",
                                press: getReasonCode
                            });
                        }
                        reasonCodeLayout.createRow(reasonCodeButton[i]);
                    }
                    equipmenDefects();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function equipmenDefects() {
            var rowsdataarray = [];
            var currentdate = new Date();
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var oneDay = 24 * 60 * 60 * 1000;
            var MINS_PER_DAY = 24 * 60;
            var MINS_PER_HOUR = 60;
            var MINS_PER_YEAR = 24 * 365 * 60
            var MINS_PER_MONTH = 24 * 30 * 60
            var MINS_PER_WEEK = 24 * 7 * 60
            var viewData = {};
            viewData.EntityName = "EquipmentDefects";
            viewData.TimeZone = [{
                ColumnName: "OpenTime"
            }, {
                ColumnName: "CloseTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.Projection = {
                EquipmentName: true,
                ReasonCodeName: true,
                OpenTime: true,
                CloseTime: true,
                Status: true,
                ApplicationUserID: true,
                ClosedUserID: true,
                Comments: true,
                ReasonCodeDesc: true
            };
            viewData.OrderBy = [{
                ColumnName: "Status",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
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
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    console.log("datavaluelength", datavalue.length);
                    if (datavalue.length > 0) {
                        for (var rows = 0; rows < datavalue.length; rows++) {
                            var rowsdata = {};
                            rowsdata.EquipmentName = datavalue[rows].EquipmentName;
                            rowsdata.ReasonCodeName = datavalue[rows].ReasonCodeName;
                            rowsdata.OpenTime = datavalue[rows].OpenTime;
                            rowsdata.CloseTime = datavalue[rows].CloseTime;
                            rowsdata.Status = datavalue[rows].Status;
                            rowsdata.ApplicationUserID = datavalue[rows].ApplicationUserID;
                            rowsdata.ClosedUserID = datavalue[rows].ClosedUserID;
                            rowsdata.Comments = datavalue[rows].Comments;
                            rowsdata.ReasonCodeDesc = datavalue[rows].ReasonCodeDesc;
                            var Status = datavalue[rows].Status;
                            console.log('datavalueStatus:', Status);
                            if (Status == "Open") {
                                var opentime = new Date(datavalue[rows].OpenTime);
                                console.log('OpenTime:', opentime)
                                var opentimems = opentime.getTime();
                                var Ageofdefectsms = currentdate.getTime();
                                var calculateagems = Ageofdefectsms - opentimems;
                                console.log('MilliSecsdiff:', calculateagems);
                                var calculateage = (calculateagems / 1000) / 60;
                                var calculateageround = Math.round(calculateage);
                                if (calculateageround == "NaN") calculateageround = '0'
                            } else {
                                var opentime = new Date(datavalue[rows].OpenTime);
                                var Closetime = new Date(datavalue[rows].CloseTime);
                                var oneDay = 24 * 60 * 60 * 1000;
                                console.log('Closetime:', Closetime)
                                var opentimems = opentime.getTime();
                                var closetimems = Closetime.getTime();
                                var calculateagems = closetimems - opentimems;
                                console.log('MilliSecsdiff:', calculateagems);
                                var calculateage = (calculateagems / 1000) / 60;
                                console.log('calculateagemsdays:', (Math.round(calculateagems / oneDay).toFixed(2)));
                                var calculateageround = Math.round(calculateage);
                                console.log('calculateageround:', calculateageround);
                                if (calculateageround == "NaN") calculateageround = '0'
                            }
                            var minutes = calculateageround;
                            days = Math.floor(minutes / MINS_PER_DAY)
                            minutes = minutes - (days * MINS_PER_DAY)
                            hr = Math.floor(minutes / MINS_PER_HOUR);
                            minutes = minutes - (hr * MINS_PER_HOUR)
                            console.log('calculateageround:', calculateageround);
                            console.log('DateTimeFormat:', days + ":" + hr + ":" + minutes);
                            var DatehrMin = days + ":" + hr + ":" + minutes;
                            rowsdata.DefectsAge = DatehrMin;
                            rowsdataarray[rowsdataarray.length] = rowsdata
                        }
                       
                        console.log('Newrowdata', rowsdata);
                        equipmentDefectsModel.setData({
                            rows: rowsdataarray,
                            equipmentDefectsCols: equipmentDefectsCols
                        });
                        equipmentDefectsTable.setModel(equipmentDefectsModel);
                        equipmentDefectsTable.bindAggregation("columns", "/equipmentDefectsCols/colls", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            console.log('bindString:', bindString);
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        equipmentDefectsTable.bindRows("/rows");
                        EquipmentPrint = rowsdataarray;
                    } else {
                        equipmentDefectsTable.bindRows("");
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
        }

        function reasonCodeGroupBy() {
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/ReasonCodeGroupBy.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("reasonCodeGroupBy: ", datavalue);
                    reasonCDGrparr = datavalue;
                    
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
        }

        function selectedEquipmentName(event) {
            var attrName = event.getSource().getText();
            var splitarr = attrName.split('(');
            var splitarr1 = splitarr[1].split(')');
            selectedEquipment = splitarr[0];
            selectedReasonCode = splitarr1[0];
            var Id1 = event.getSource().getId();
            cancelButton.setEnabled(true);
            saveButton.setEnabled(true);
            console.log('selectedEquipment 1122--', selectedEquipment);
            console.log('selectedReasonCode 1122--', selectedReasonCode);
            for (var t = 0; t < equipmentDefectsButton.length; t++) {
                console.log('tval : ' + t);
                if (equipmentDefectsButton[t].getText() != attrName) {
                    console.log('equipmentButton: ', equipmentDefectsButton[t].setEnabled(false));
                }
                console.log('equipmentButton: ', equipmentDefectsButton[t].getText());
            }
        }

        function getReasonCode(event) {
            var attrName = event.getSource().getText();
            var splitarr = attrName.split('(');
            selectedReasonCode = splitarr[0];
            cancelButton.setEnabled(true);
            console.log('selected reasonCodeButton splitarr1--', selectedReasonCode);
            for (var t = 0; t < reasonCodeButton.length; t++) {
                var temp = reasonCodeButton[t].getText().split('(');
                var looparr = temp[0];
                if (looparr != selectedReasonCode) {
                    console.log('reasonCodeButton: ', reasonCodeButton[t].setEnabled(false));
                }
                console.log('reasonCodeButton: ', reasonCodeButton[t].getText());
            }
            console.log('selectedReasonCode--', selectedReasonCode);
        }

        function CloseEquipmentReasonCode(equpID, ResnCd, comments) {
            var epmentID = equpID;
            var resnCodeName = ResnCd;
            var comments = comments;
            console.log("in CloseEquipmentReasonCode comments are......" + comments);
            var problemUrl = '/'+schemaPackName+'/xsds/shopfloor/CloseEquipmenDefectsLog.xsjs';
            var viewData = {};
            viewData.euipmentID = epmentID;
            viewData.reasonCodeName = resnCodeName;
            viewData.sessionUserId = sessionUserId;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            viewData.comments = comments;
             
            $.ajax({
                method: 'POST',
                url: problemUrl,
                contentType: "application/json",
                data: JSON.stringify(viewData),
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                async: false,
                success: function(response) {
                    console.log("Entered into Success " + response);
                    equipmenDefects();
                },
                error: function(jqXHR, textStatus, errorThrown) {}
            });
        }
      
        var PrintButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var EquipmentData = null;
                EquipmentData = EquipmentPrint;
                var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                winprint = window.open("", "NGIMES", sOption);
                winprint.document.write("<html>");
                winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
                winprint.document.write("</head>");
                winprint.document.write("<body>");
                winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
                winprint.document.write('<center><h2 style="font-family:Arial;">Closed ReasonCodes Report</h2></center>');
                //Start  Equipment Wise Reason Codes Print  //
                var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h3>Closed Reason Codes</h3><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReasonCode Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReasonCode Description</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Opened By</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Open Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Closed By</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Close Time</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Close Comments</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Age Of the Defects(DD:HH:MIN)</th>" + "</tr>";
                for (var windex = 0; windex < EquipmentData.length; windex++) {
                    table1 += "<tr><td style='border : 2px solid black;padding: 5" + "px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].EquipmentName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].ReasonCodeName) + '</td>';
                    if (EquipmentData[windex].ReasonCodeDesc != null && EquipmentData[windex].ReasonCodeDesc != undefined) {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].ReasonCodeDesc) + '</td>'
                    } else {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                    }
                    table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].ApplicationUserID) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].OpenTime) + '</td>';
                    if (EquipmentData[windex].ClosedUserID != null && EquipmentData[windex].ClosedUserID != undefined) {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].ClosedUserID) + '</td>';
                    } else {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>'";
                    }
                    if (EquipmentData[windex].CloseTime != null && EquipmentData[windex].CloseTime != undefined) {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].CloseTime) + '</td>';
                    } else {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>'";
                    }
                    table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].Status) + '</td>';
                    if (EquipmentData[windex].Comments != null && EquipmentData[windex].Comments != undefined) {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].Comments) + '</td>';
                    } else {
                        table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                    }
                    table1 = table1 + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (EquipmentData[windex].DefectsAge) + '</td>' + '</tr>';
                }
                winprint.document.write('</table>');
                winprint.document.write(table1);
                winprint.document.write('</body></html>');
                winprint.window.stop();
            }
        });
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1100px',
            columns: 8,
            widths: ['180px', '160px', '120px', '130px', '120px', '120px', '80px', '100px']
        });
        layoutUnit.removeAllRows();
        equipmentPanel.setTitle(new sap.ui.core.Title({
            text: "Equipments Wise Reason Codes"
        }));
        equipmentPanel.removeAllContent();
        equipmentPanel.addContent(equipmentLayout);
        reasonCodePanel.setTitle(new sap.ui.core.Title({
            text: "Reason Codes"
        }));
        reasonCodePanel.removeAllContent();
        reasonCodePanel.addContent(reasonCodeLayout);
        var reasonCodeCell = new sap.ui.commons.layout.MatrixLayoutCell();
        reasonCodeCell.setColSpan(10);
        reasonCodeCell.addContent(reasonCodePanel);
        equipmentDefectsPanel.setTitle(new sap.ui.core.Title({
            text: "Closed Reason Codes"
        }));
        equipmentDefectsPanel.removeAllContent();
        equipmentDefectsPanel.addContent(equipmentDefectsTable);
        var equipmentDefectsCell = new sap.ui.commons.layout.MatrixLayoutCell();
        equipmentDefectsCell.setColSpan(10);
        equipmentDefectsCell.addContent(equipmentDefectsPanel);
        layoutUnit.createRow(equipmentCell);
        layoutUnit.createRow("");
        layoutUnit.createRow(saveButton, cancelButton, PrintButton);
        layoutUnit.createRow(equipmentDefectsCell);
        return layoutUnit;
    }
});