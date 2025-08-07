sap.ui.jsview("com.atachi.base.shopfloor.MultipleSelectionLOT", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.MultipleSelectionLOT";
    },
    createContent: function(oController) {
        console.log('Screen: MultipleSelection');
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        serverResponse.setText("Please Configure Buttons from Configuration Operation.");
        // Kishore Changes Start
        var count = 0;
        var reasonCDGrparr = null;
        //Tables, Layout, Panels and Cells  Start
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
                "ColumnName": "ReasonCode Count",
                "BindingAttribute": "RCCNT"
            }, {
                "ColumnName": "Employee Name",
                "BindingAttribute": "ApplicationUserID"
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
            widths: ['180px', '180px', '180px', '180px', '180px', '100px', '100px', '100px']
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
        var LOTNumberslb = new sap.ui.commons.Label({
            text: "LOT Number :"
        })
        var Lotnumbers = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
                var lotnumber = Lotnumbers.getValue()
                if (Lotnumbers.getValue() != '' && Lotnumbers.getValue() != null && Lotnumbers.getValue() != undefined && Lotnumbers.getValue() != 'Select') {
                    getEquipmentname(lotnumber)
                } else {
                    oButton1.setEnabled(false)
                    oButton2.setEnabled(false)
                }
            }
        });
        Lotnumbers.addItem(new sap.ui.core.ListItem({
            text: 'Select'
        }))
        //Layout, Panels and Cells  end
        //Buttons or vars start 
        var selectedEquipment = null;
        var selectedReasonCode = null;
        var equipmentButton = null;
        equipmentButton = [];
        var reasonCodeButton = null;
        reasonCodeButton = [];
        var saveButton = new sap.ui.commons.Button({
            text: "Save",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (oButton2.getStyle() == "Accept") {
                    for (i = 0; i < reasonCodeButton.length; i++) {
                        var style = reasonCodeButton[i].getEnabled()
                        if (style) {
                            var selectedReasonCode = reasonCodeButton[i].getText()
                            selectedReasonCode = selectedReasonCode.split('(')
                            selectedReasonCode = selectedReasonCode[0]
                            break;
                        }
                    }
                    for (i = 0; i < equipmentButton.length; i++) {
                        var style = equipmentButton[i].getStyle()
                        if (style == "Reject") {
                            var selectedEquipment = equipmentButton[i].getText()
                            alert("Equipmentdesc" + Equipmentdesc)
                            insertEquipmentReasonCode(selectedEquipment, selectedReasonCode, Equipmentdesc);
                            console.log('selected Multiple EquipmentCode --', selectedEquipment);
                            console.log('selected single ReasonCode --', selectedReasonCode);
                        }
                    }
                } else if (oButton1.getStyle() == "Accept") {
                    for (i = 0; i < equipmentButton.length; i++) {
                        var style = equipmentButton[i].getEnabled()
                        if (style) {
                            var selectedEquipment = equipmentButton[i].getText()
                            break;
                            console.log('selected Multiple EquipmentCode --', selectedEquipment);
                            console.log('selected single ReasonCode --', selectedReasonCode);
                        }
                    }
                    for (i = 0; i < reasonCodeButton.length; i++) {
                        var style = reasonCodeButton[i].getStyle()
                        if (style == "Reject") {
                            var selectedReasonCode = reasonCodeButton[i].getText()
                            selectedReasonCode = selectedReasonCode.split('(')
                            selectedReasonCode = selectedReasonCode[0]
                            insertEquipmentReasonCode(selectedEquipment, selectedReasonCode);
                            console.log('selected Multiple ReasonCode --', selectedReasonCode);
                            console.log('selectedEquipment single--', selectedEquipment);
                        }
                    }
                } else if (oButton1.getStyle() == "Default" && oButton2.getStyle() == "Default") {
                    mbox("INFO", "MultipleSelection", "Please select  buttons MultipleDefects/SingleMould OR MultipleMould/SingleDefects");
                }
                console.log('selectedEquipment--', selectedEquipment);
                console.log('selectedReasonCode--', selectedReasonCode);
                reasonCodeGroupBy();
                for (var t = 0; t < equipmentButton.length; t++) {
                    equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                    equipmentButton[t].setEnabled(true)
                }
                for (var t = 0; t < reasonCodeButton.length; t++) {
                    reasonCodeButton[t].setEnabled(true)
                    reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                }
                oButton1.setStyle(sap.ui.commons.ButtonStyle.Default);
                oButton2.setStyle(sap.ui.commons.ButtonStyle.Default);
            }
        });
        var oButton1 = new sap.ui.commons.Button({
            text: 'MultipleDefects/SingleMould',
            enabled: false,
            width: "auto",
            press: function() {
                layoutUnit.removeAllRows()
                layoutUnit.createRow("", LOTNumberslb, Lotnumbers);
                layoutUnit.createRow("", oButton1, oButton2, '');
                layoutUnit.createRow(reasonCodeCell);
                layoutUnit.createRow(equipmentCell);
                layoutUnit.createRow("");
                layoutUnit.createRow(saveButton, '', '', cancelButton);
                layoutUnit.createRow(equipmentDefectsCell);
                oButton1.setStyle(sap.ui.commons.ButtonStyle.Accept);
                oButton2.setStyle(sap.ui.commons.ButtonStyle.Default);
                var oCore = sap.ui.getCore();
                for (var t = 0; t < reasonCodeButton.length; t++) {
                    reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                    reasonCodeButton[t].setEnabled(true)
                }
                for (var t = 0; t < equipmentButton.length; t++) {
                    equipmentButton[t].setEnabled(true)
                    equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                }
            }
        });
        var oButton2 = new sap.ui.commons.Button({
            text: 'MultipleMould/SingleDefects',
            width: "auto",
            enabled: false,
            press: function() {
                layoutUnit.removeAllRows()
                layoutUnit.createRow("", LOTNumberslb, Lotnumbers);
                layoutUnit.createRow("", oButton1, oButton2, '');
                layoutUnit.createRow(equipmentCell);
                layoutUnit.createRow(reasonCodeCell);
                layoutUnit.createRow("");
                layoutUnit.createRow(saveButton, '', '', cancelButton);
                layoutUnit.createRow(equipmentDefectsCell);
                oButton2.setStyle(sap.ui.commons.ButtonStyle.Accept);
                oButton1.setStyle(sap.ui.commons.ButtonStyle.Default);
                var oCore = sap.ui.getCore();
                for (var k = 0; k < equipmentButton.length; k++) {
                    equipmentButton[k].setStyle(sap.ui.commons.ButtonStyle.Default)
                    equipmentButton[k].setEnabled(true)
                }
                for (var m = 0; m < reasonCodeButton.length; m++) {
                    reasonCodeButton[m].setEnabled(true)
                    reasonCodeButton[m].setStyle(sap.ui.commons.ButtonStyle.Default)
                }
            }
        });
        loadLOTNumbres()

        function loadLOTNumbres() {
            console.log('Inside orderIds: ');
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "OrderRequest";
            oAttributeMapData.Projection = {
                LotNumber: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log('Inside1: ', data);
                    if (data.length > 0) {
                        for (var k = 0; k < data.length; k++) {
                            Lotnumbers.addItem(new sap.ui.core.ListItem({
                                text: data[k].LotNumber
                            }));
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var cancelButton = new sap.ui.commons.Button({
            text: "Cancel",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                for (var t = 0; t < equipmentButton.length; t++) {
                    equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                    equipmentButton[t].setEnabled(true);
                }
                for (var t = 0; t < reasonCodeButton.length; t++) {
                    reasonCodeButton[t].setEnabled(true);
                    reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Default)
                }
                oButton1.setStyle(sap.ui.commons.ButtonStyle.Default);
                oButton2.setStyle(sap.ui.commons.ButtonStyle.Default);
            }
        });
        //Buttons or vars end
        //Functions start
        reasonCodeGroupBy();

        function getEquipmentname(lotnumber) {
            var viewData = {};
            viewData.EntityName = "MoldInventoryHistory";
            viewData.Condition = [{
                ColumnName: "LOTNumber",
                Value: lotnumber
            }, {
                ColumnName: "MoldStatus",
                Value: "Assigned"
            }];
            viewData.Projection = {
                MoldNumber: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    if (data.length > 0) {
                        oButton1.setEnabled(true)
                        oButton2.setEnabled(true)
                        console.log('equipmentButton.length: ', equipmentButton.length);
                        if (equipmentButton.length > 0) {
                            console.log('Restting equip arry11');
                            equipmentButton = null;
                            equipmentButton = [];
                            equipmentButton.length = 0;
                        }
                        for (var i = 0; i < data.length; i++) {
                            if (i == 0) {
                                console.log('Restting equip arry 1234');
                                equipmentButton = null;
                                equipmentButton = [];
                                equipmentButton.length = 0;
                            }
                            console.log("Equipments: " + data[i].MoldNumber);
                            equipmentButton[i] = new sap.ui.commons.Button({
                                text: data[i].MoldNumber,
                                width: "120px",
                                height: "50px",
                                press: selectedEquipmentName
                            });
                        }
                        if (equipmentButton.length > 0) {
                            console.log('Inside row create');
                            var equipLength = equipmentButton.length;
                            console.log('equipLength', equipLength);
                            var lengthvar = equipLength / 5;
                            console.log('lengthvar', lengthvar);
                            //var isff =isFloat(lengthvar);
                            lengthvar = parseInt(lengthvar);
                            console.log('afteeer lengthvar', lengthvar);
                            for (var j = 0; j < equipmentButton.length; j++) {
                                equipmentLayout.createRow(equipmentButton[j], equipmentButton[j + 1], equipmentButton[j + 2], equipmentButton[j + 3], equipmentButton[j + 4]);
                                j = j + 4;
                            }
                        }
                    } else {
                        mbox("INFORMATION", "MoldNumbers", "Selected LOT Number :" + lotnumber + " Molds  are not assinged");
                        equipmentLayout.removeAllRows();
                        oButton1.setEnabled(false)
                        oButton2.setEnabled(false)
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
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
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                        var Rccnt = 0;
                        var temp = true;
                        var ReasonCodeName = reasonCodearr[i].ReasonCodesName
                        console.log('ReasonCodeName:', ReasonCodeName)
                        for (var open = 0; open < reasonCDGrparr.length; open++) {
                            if (reasonCDGrparr[open].ReasonCodeName == ReasonCodeName) {
                                Rccnt = reasonCDGrparr[open].RCCNT
                                break;
                            }
                        }
                        reasonCodeButton[i] = new sap.ui.commons.Button({
                            text: reasonCodearr[i].ReasonCodesName + '(' + Rccnt + ')',
                            width: "140px",
                            height: "50px",
                            press: getReasonCode
                        });
                    }
                    if (reasonCodeButton.length > 0) {
                        console.log('Inside row create');
                        var equipLength = reasonCodeButton.length;
                        console.log('equipLength', equipLength);
                        var lengthvar = equipLength / 5;
                        console.log('lengthvar', lengthvar);
                        lengthvar = parseInt(lengthvar);
                        console.log('afteeer lengthvar', lengthvar);
                        for (var j = 0; j < reasonCodeButton.length; j++) {
                            reasonCodeLayout.createRow(reasonCodeButton[j], reasonCodeButton[j + 1], reasonCodeButton[j + 2], reasonCodeButton[j + 3], reasonCodeButton[j + 4]);
                            j = j + 4;
                        }
                    }
                    equipmenDefects();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // Reason codes function - end
        // Equipment Wise Defects - start
        function equipmenDefects() {
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectEquipmentData.xsjs",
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
                    console.log("datavalue", datavalue);
                    if (datavalue.length > 0) {
                        equipmentDefectsModel.setData({
                            rows: datavalue,
                            equipmentDefectsCols: equipmentDefectsCols
                        });
                        equipmentDefectsTable.setModel(equipmentDefectsModel);
                        equipmentDefectsTable.bindAggregation("columns", "/equipmentDefectsCols/colls", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        equipmentDefectsTable.bindRows("/rows");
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
            onChangeLoad.EntityName = "EquipmentDefects";
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/ReasonCodeGroupBy.xsjs",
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
                    getReasonCodename();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
        }

        function selectedEquipmentName(event) {
            var attrName = event.getSource().getText();
            var count = 0;
            selectedEquipment = attrName;
            var Id1 = event.getSource().getId();
            cancelButton.setEnabled(true);
            var MultipleMouldstyle = oButton2.getStyle()
            if (MultipleMouldstyle == "Accept") {
                for (var t = 0; t < equipmentButton.length; t++) {
                    if (equipmentButton[t].getText() == attrName) {
                        console.log('equipmentButton: ', equipmentButton[t].setEnabled(true));
                        equipmentButton[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
                        var style = equipmentButton[t].getStyle()
                        console.log('style', style)
                        if (style == "Reject") {
                            count++;
                        }
                    }
                    console.log('equipmentButton: ', equipmentButton[t].getText());
                }
            } else {
                console.log('--------selectedEquipment---------', selectedEquipment);
                for (var t = 0; t < equipmentButton.length; t++) {
                    if (equipmentButton[t].getText() != attrName) {
                        console.log('equipmentButton: ', equipmentButton[t].setEnabled(false));
                        count++;
                    }
                    console.log('equipmentButton: ', equipmentButton[t].getText());
                }
            }
            console.log("count value issss  ::: " + count);
        }
        console.log("count value issssssssssss" + count);

        function getReasonCode(event) {
            var attrName = event.getSource().getText();
            var splitarr = attrName.split('(');
            selectedReasonCode = splitarr[0];
            cancelButton.setEnabled(true);
            var MultipleReasonstyle = oButton1.getStyle()
            console.log('selected reasonCodeButton splitarr1--', selectedReasonCode);
            for (var t = 0; t < reasonCodeButton.length; t++) {
                if (MultipleReasonstyle == "Accept") {
                    if (reasonCodeButton[t].getText() == attrName) {
                        console.log('equipmentButton: ', reasonCodeButton[t].setEnabled(true));
                        reasonCodeButton[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
                        var style = reasonCodeButton[t].getStyle()
                        console.log('style', style)
                    }
                } else {
                    var temp = reasonCodeButton[t].getText().split('(');
                    var looparr = temp[0];
                    if (looparr != selectedReasonCode) {
                        console.log('reasonCodeButton: ', reasonCodeButton[t].setEnabled(false));
                    }
                }
                console.log('reasonCodeButton: ', reasonCodeButton[t].getText());
            }
            console.log('selectedReasonCode--', selectedReasonCode);
        }

        function insertEquipmentReasonCode(equpID, ResnCd) {
            var epmentID = equpID;
            var resnCodeName = ResnCd;
            var problemUrl = "/" + schemaPackName + "/xsds/shopfloor/InsertEquipmenDefectsLog.xsjs";
            var viewData = {};
            viewData.euipmentID = epmentID;
            viewData.reasonCodeName = resnCodeName;
            viewData.sessionUserId = sessionUserId;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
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

        function equipmentdesc(selectedEquipment) {
            var EquipmentDesc;
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Equipment";
            oAttributeMapData.Condition = [{
                ColumnName: "EquipmentName",
                Value: selectedEquipment
            }];
            oAttributeMapData.Projection = {
                EquipmentDescription: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    EquipmentDesc = data[0].EquipmentDescription;
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return EquipmentDesc;
        }
        // Equipment Wise Defects - end
        // Functions end
        // Kishore Changes end
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1140px',
            columns: 8,
            widths: ['180px', '200px', '200px', '130px', '120px', '120px', '80px', '100px']
        });
        layoutUnit.removeAllRows();
        //Kishore code start
        equipmentPanel.setTitle(new sap.ui.core.Title({
            text: "Equipments"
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
            text: "Equipment Wise Reason Codes"
        }));
        equipmentDefectsPanel.removeAllContent();
        equipmentDefectsPanel.addContent(equipmentDefectsTable);
        var equipmentDefectsCell = new sap.ui.commons.layout.MatrixLayoutCell();
        equipmentDefectsCell.setColSpan(10);
        equipmentDefectsCell.addContent(equipmentDefectsPanel);
        layoutUnit.createRow("", LOTNumberslb, Lotnumbers);
        layoutUnit.createRow("", oButton1, oButton2, '');
        return layoutUnit;
    }
});