sap.ui.jsview("com.atachi.base.shopfloor.Assetmgnt_Form", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Assetmgnt_Form";
    },
    createContent: function(oController) {
        console.log("ScreenName:Assetmgnt_Form.view.js");
        var parNodes = [];
        var parNodesName = [];
        var keyArray = [];
        var parentArray = [];
        var keyParentArray = [];
        var keyNameArray = [];
        var selectedFurnes = null;
        var selectedMachine = null;
        var selectedSection = null;
        var selectedMold = null;
        var assignFlag = null;
        assignFlag = true;
        var jsonObj = null;
        var buttonArr = [];
        var sectionArr = [];
        var furnesArr = [];
        var machineArr = [];
        var moldArr = [];
        var forBatchArr = [];
        var batchNumberDD = null;
        var batchNumberLabel = null;
        var unassignFlag = null;
        unassignFlag = true;
        var AssetMgnmtTable = new sap.ui.table.DataTable({
            width: '1050px',
            visibleRowCount: 10,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        var AssetMgnmtModel = new sap.ui.model.json.JSONModel();
        var AssetMgnmtCols = {
            "colls": [{
                "ColumnName": "ID",
                "BindingAttribute": "MoldIssueID"
            }, {
                "ColumnName": "Batch Number",
                "BindingAttribute": "BatchNumber"
            }, {
                "ColumnName": "Furnes Name",
                "BindingAttribute": "FurnesName"
            }, {
                "ColumnName": "Machine Name",
                "BindingAttribute": "MachineName"
            }, {
                "ColumnName": "Section Name",
                "BindingAttribute": "SectionName"
            }, {
                "ColumnName": "Mold Name",
                "BindingAttribute": "MoldName"
            }, {
                "ColumnName": "UserID",
                "BindingAttribute": "UserID"
            }, {
                "ColumnName": "Modified Date Time",
                "BindingAttribute": "ModifiedDateTime"
            }, {
                "ColumnName": "Activity",
                "BindingAttribute": "Activity"
            }, {
                "ColumnName": "Mold Status",
                "BindingAttribute": "MoldStatus"
            }]
        };
        var saveButton = new sap.ui.commons.Button({
            text: "Assign",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (batchNumberDD.getValue() == null || batchNumberDD.getValue() == undefined || batchNumberDD.getValue() == '' || batchNumberDD.getValue() == 'Select') {
                    selectedMold = '';
                    mbox("ERROR", "Batch Number", "Please Select Any Batch Number.");
                    batchNumberDD.setEnabled(true);
                } else if (selectedMold != null && selectedMold != '' && selectedMold != undefined) {
                    if (assignFlag != null && assignFlag != '' && assignFlag != undefined && assignFlag == true) {
                        insertAssignment(selectedFurnes, selectedMachine, selectedSection, selectedMold, 'Assigned');
                        cancelButton.setEnabled(false);
                        for (var t = 0; t < sectionArr.length; t++) {
                            sectionArr[t].setEnabled(false);
                        }
                        for (var t = 0; t < machineArr.length; t++) {
                            machineArr[t].setEnabled(false);
                        }
                    } else {
                        mbox("ERROR", "Mold Panel", "Selected Mold is already assigned.");
                        //cancel opration 
                        for (var t = 0; t < furnesArr.length; t++) {
                            furnesArr[t].setEnabled(true);
                        }
                        for (var t = 0; t < sectionArr.length; t++) {
                            sectionArr[t].setEnabled(false);
                        }
                        for (var t = 0; t < machineArr.length; t++) {
                            machineArr[t].setEnabled(false);
                        }
                        resetVars();
                        saveButton.setEnabled(false);
                        unAssignButton.setEnabled(false);
                        MoldLayout.removeAllRows();
                    }
                    saveButton.setEnabled(false);
                    unAssignButton.setEnabled(false);
                    batchNumberDD.setEnabled(false);
                    assignFlag = true;
                    batchNumberDD.setValue('Select');
                } else {
                    selectedMold = '';
                    mbox("ERROR", "Mold Panel", 'Please Select Mold');
                }
            }
        });
        var unAssignButton = new sap.ui.commons.Button({
            text: "Replace",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                if (batchNumberDD.getValue() == null || batchNumberDD.getValue() == undefined || batchNumberDD.getValue() == '' || batchNumberDD.getValue() == 'Select') {
                    selectedMold = '';
                    mbox("ERROR", "Batch Number", "Please Select Any Batch Number.");
                    batchNumberDD.setEnabled(true);
                } else if (selectedMold != null && selectedMold != '' && selectedMold != undefined) {
                    if (unassignFlag != null && unassignFlag != '' && unassignFlag != undefined && unassignFlag == true) {
                        insertAssignment(selectedFurnes, selectedMachine, selectedSection, selectedMold, 'UnAssign');
                        cancelButton.setEnabled(false);
                        for (var t = 0; t < sectionArr.length; t++) {
                            sectionArr[t].setEnabled(false);
                        }
                        for (var t = 0; t < machineArr.length; t++) {
                            machineArr[t].setEnabled(false);
                        }
                        saveButton.setEnabled(false);
                        unAssignButton.setEnabled(false);
                        assignFlag = true;
                        unassignFlag = true;
                        batchNumberDD.setEnabled(false);
                        batchNumberDD.setValue('Select');
                    } else {
                        mbox("ERROR", "Mold Panel", "Selected Mold is Not assigned.");
                        //cancel opration 
                        for (var t = 0; t < furnesArr.length; t++) {
                            furnesArr[t].setEnabled(true);
                        }
                        for (var t = 0; t < sectionArr.length; t++) {
                            sectionArr[t].setEnabled(false);
                        }
                        for (var t = 0; t < machineArr.length; t++) {
                            machineArr[t].setEnabled(false);
                        }
                        resetVars();
                        saveButton.setEnabled(false);
                        unAssignButton.setEnabled(false);
                        MoldLayout.removeAllRows();
                    }
                    saveButton.setEnabled(false);
                    unAssignButton.setEnabled(false);
                    batchNumberDD.setEnabled(false);
                    assignFlag = true;
                    unassignFlag = true;
                    batchNumberDD.setValue('Select');
                } else {
                    selectedMold = '';
                    mbox("ERROR", "Mold Panel", 'Please Select Mold');
                }
            }
        });
        var moveToRepairButton = new sap.ui.commons.Button({
            text: "Move-To-Store",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                insertAssignment(selectedFurnes, selectedMachine, selectedSection, selectedMold, 'Move-To-Store');
                cancelButton.setEnabled(false);
            }
        });
        var moveToStreButton = new sap.ui.commons.Button({
            text: "Move-To-Repair",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                insertAssignment(selectedFurnes, selectedMachine, selectedSection, selectedMold, 'Move-To-Repair');
                cancelButton.setEnabled(false);
            }
        });
        var cancelButton = new sap.ui.commons.Button({
            text: "Cancel",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                for (var t = 0; t < furnesArr.length; t++) {
                    furnesArr[t].setEnabled(true);
                }
                for (var t = 0; t < sectionArr.length; t++) {
                    sectionArr[t].setEnabled(false);
                }
                for (var t = 0; t < machineArr.length; t++) {
                    machineArr[t].setEnabled(false);
                }
                for (var t = 0; t < moldArr.length; t++) {
                    moldArr[t].setEnabled(false);
                    moldArr[t].setStyle(sap.ui.commons.ButtonStyle.Default);
                }
                resetVars();
                MoldLayout.removeAllRows();
                batchNumberDD.setValue('Select');
                batchNumberDD.setEnabled(false);
            }
        });
        batchNumberLabel = new sap.ui.commons.Label({
            text: "Select Batch Number:",
            required: true,
            labelFor: "batchNumberDD"
        });
        batchNumberDD = new sap.ui.commons.DropdownBox({
            enabled: false
        });
        batchNumberDD.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        batchNumberDD.setTooltip("Select Batch Number");
        loadUnitNumber();
        assetMngmnt();

        function resetVars() {
            selectedFurnes = '';
            selectedMachine = '';
            selectedSection = '';
            selectedMold = '';
            assignFlag = true;
            unassignFlag = true;
        }

        function insertAssignment(furnesID, machineID, secID, moldID, activity) {
            var furID = furnesID;
            var machneID = machineID;
            var sectionID = secID;
            var mldID = moldID;
            var insertUrl = "/" + schemaPackName + "/xsds/shopfloor/AssignUnAssign.xsjs";
            var viewData = {};
            viewData.FurnesName = furID;
            viewData.MachineName = machneID;
            viewData.SectionName = sectionID;
            viewData.MoldName = mldID;
            viewData.UserID = sessionUserId;
            viewData.ModifiedDateTime = new Date();
            viewData.Activity = activity;
            viewData.MoldStatus = activity;
            viewData.BatchNumber = batchNumberDD.getValue();
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                method: 'POST',
                url: insertUrl,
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
                    for (var t = 0; t < furnesArr.length; t++) {
                        furnesArr[t].setEnabled(true);
                    }
                    for (var t = 0; t < machineArr.length; t++) {
                        machineArr[t].setEnabled(true);
                    }
                    for (var t = 0; t < sectionArr.length; t++) {
                        sectionArr[t].setEnabled(true);
                    }
                    MoldLayout.removeAllRows();
                    resetVars();
                    console.log("Entered into Success " + response);
                    assetMngmnt();
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    if (jqXHR.responseText == undefined) {
                        oResult.setText('undefined value from server');
                    } else {
                        oResult.setText(jqXHR.responseText);
                    }
                }
            });
        }

        function assetMngmnt() {
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var viewData = {};
            viewData.TimeZone = [{
                ColumnName: "ModifiedDateTime"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.EntityName = "IssuedMoldDetails";
            viewData.Projection = {
                MoldIssueID: true,
                FurnesName: true,
                MachineName: true,
                SectionName: true,
                MoldName: true,
                UserID: true,
                ModifiedDateTime: true,
                Activity: true,
                MoldStatus: true,
                BatchNumber: true
            };
            viewData.OrderBy = [{
                ColumnName: "ModifiedDateTime",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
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
                    if (datavalue.length > 0) {
                        AssetMgnmtModel.setData({
                            rows: datavalue,
                            AssetMgnmtCols: AssetMgnmtCols
                        });
                        AssetMgnmtTable.setModel(AssetMgnmtModel);
                        AssetMgnmtTable.bindAggregation("columns", "/AssetMgnmtCols/colls", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        AssetMgnmtTable.bindRows("/rows");
                    } else {
                        AssetMgnmtTable.bindRows("");
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
        }

        function buildMolds() {
            MoldLayout.removeAllRows();
            var viewData = {};
            viewData.EntityName = "IssuedMoldDetails";
            viewData.Condition = [{
                ColumnName: "MoldStatus",
                Value: ["Issued", "Assigned"],
                ConType: "or"
            }];
            viewData.Projection = {
                MoldName: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                    console.log('buildMolds data : ', data);
                    console.log('buildMolds data: ', data.length);
                    if (moldArr.length > 0) {
                        moldArr = null;
                        moldArr = [];
                        moldArr.length = 0;
                    }
                    var m = 0;
                    for (var i = 0; i < data.length; i++) {
                        if (data[i].MoldName != null && data[i].MoldName != undefined && data[i].MoldName != '') {
                            moldArr[m] = new sap.ui.commons.Button({
                                text: data[i].MoldName,
                                width: "150px",
                                height: "50px",
                                enabled: false,
                                press: selectedMoldName
                            });
                            m++;
                        }
                    }
                    if (moldArr.length > 0) {
                        console.log('Inside row create');
                        var equipLength = moldArr.length;
                        console.log('equipLength', equipLength);
                        var lengthvar = equipLength / 5;
                        console.log('lengthvar', lengthvar);
                        lengthvar = parseInt(lengthvar);
                        console.log('afteeer lengthvar', lengthvar);
                        var secCnt = 0;
                        var secPanlCnt = 1;
                        for (var j = 0; j < moldArr.length; j++) {
                            MoldLayout.createRow(moldArr[j], moldArr[j + 1]);
                            MoldLayout.createRow(moldArr[j + 2], moldArr[j + 3]);
                            MoldPanel.addContent(MoldLayout);
                            j = j + 3;
                            secCnt++;
                            secPanlCnt++;
                        };
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function selectedFurnesName(event) {
            var attrName = event.getSource().getText();
            selectedFurnes = attrName;
            var Id1 = event.getSource().getId();
            cancelButton.setEnabled(true);
            console.log('selectedFurnes--', selectedFurnes);
            for (var t = 0; t < furnesArr.length; t++) {
                if (furnesArr[t].getText() != attrName) {
                    console.log('equipmentButton: ', furnesArr[t].setEnabled(false));
                }
            }
            loadInitData(selectedFurnes, 'Furnes');
        }

        function selectedMachineName(event) {
            var attrName = event.getSource().getText();
            selectedMachine = attrName;
            var Id1 = event.getSource().getId();
            cancelButton.setEnabled(true);
            console.log('selectedMachine--', selectedMachine);
            for (var t = 0; t < machineArr.length; t++) {
                if (machineArr[t].getText() != attrName) {
                    console.log('machineArr: ', machineArr[t].setEnabled(false));
                }
            }
            loadInitData(selectedMachine, 'Machine');
        }

        function selectedSectionName(event) {
            var attrName = event.getSource().getText();
            selectedSection = attrName;
            var Id1 = event.getSource().getId();
            cancelButton.setEnabled(true);
            console.log('selectedSection--', selectedSection);
            for (var t = 0; t < sectionArr.length; t++) {
                if (sectionArr[t].getText() != attrName) {
                    sectionArr[t].setEnabled(false);
                }
            }
            batchNumberDD.setEnabled(true);
        }

        function selectedMoldName(event) {
            var attrName = event.getSource().getText();
            if (selectedMold != null && selectedMold != '' && selectedMold != undefined) {
                if (selectedMold.indexOf(attrName) == -1) {
                    selectedMold = selectedMold + ';' + attrName;
                }
            } else {
                selectedMold = attrName;
            }
            var Id1 = event.getSource().getId();
            cancelButton.setEnabled(true);
            unAssignButton.setEnabled(true);
            saveButton.setEnabled(true);
            console.log('selectedMold--', selectedMold);
            for (var t = 0; t < moldArr.length; t++) {
                if (moldArr[t].getText() == attrName) {
                    if (moldArr[t].getStyle() == 'Accept') {
                        assignFlag = false;
                        for (var t = 0; t < moldArr.length; t++) {
                            if (moldArr[t].getText() == attrName) {
                                moldArr[t].setStyle(sap.ui.commons.ButtonStyle.Reject)
                            } else {
                                moldArr[t].setEnabled(false)
                            }
                        }
                    } else if (moldArr[t].getStyle() == 'Default') {
                        unassignFlag = false;
                    }
                    moldArr[t].setStyle(sap.ui.commons.ButtonStyle.Reject);
                }
            }
        }

        function getMoldsForSelected() {
            MoldLayout.removeAllRows();
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var viewData = {};
            viewData.EntityName = "IssuedMoldDetails";
            viewData.Projection = {
                MoldName: true,
                MoldStatus: true
            };
            viewData.Condition = [{
                ColumnName: "MoldStatus",
                Value: ["Issued", "Assigned", "UnAssign"],
                ConType: "or"
            }, {
                ColumnName: "FurnesName",
                Value: selectedFurnes
            }, {
                ColumnName: "MachineName",
                Value: selectedMachine
            }, {
                ColumnName: "SectionName",
                Value: selectedSection
            }]
            viewData.OrderBy = [{
                ColumnName: "MoldStatus",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                    console.log("MoldName data: ", datavalue);
                    console.log("moldArr data: ", moldArr);
                    if (moldArr.length > 0) {
                        moldArr = null;
                        moldArr = [];
                        moldArr.length = 0;
                    }
                    if (datavalue.length > 0) {
                        forBatchArr = null;
                        forBatchArr = [];
                        forBatchArr = datavalue;
                        for (var j = 0; j < datavalue.length; j++) {
                            moldArr[j] = new sap.ui.commons.Button({
                                text: datavalue[j].MoldName,
                                width: "150px",
                                height: "50px",
                                //checked: stringToBoolean("1")
                                press: selectedMoldName
                            });
                        }
                        // Build Molds -- start
                        if (moldArr.length > 0) {
                            console.log('Inside row create');
                            var equipLength = moldArr.length;
                            console.log('equipLength', equipLength);
                            var lengthvar = equipLength / 5;
                            console.log('lengthvar', lengthvar);
                            lengthvar = parseInt(lengthvar);
                            console.log('afteeer lengthvar', lengthvar);
                            var secCnt = 0;
                            var secPanlCnt = 1;
                            for (var j = 0; j < moldArr.length; j++) {
                                MoldLayout.createRow(moldArr[j], moldArr[j + 1]);
                                MoldLayout.createRow(moldArr[j + 2], moldArr[j + 3]);
                                MoldPanel.addContent(MoldLayout);
                                j = j + 3;
                                secCnt++;
                                secPanlCnt++;
                            };
                            //setting style for mold buttons - start
                            for (var t = 0; t < moldArr.length; t++) {
                                moldArr[t].setEnabled(false);
                            }
                            for (var j = 0; j < moldArr.length; j++) {
                                for (var t = 0; t < datavalue.length; t++) {
                                    if (moldArr[j].getText() == datavalue[t].MoldName) {
                                        moldArr[j].setEnabled(true);
                                        if (datavalue[t].MoldStatus == 'Assigned') {
                                            moldArr[j].setStyle(sap.ui.commons.ButtonStyle.Accept);
                                        } else if (datavalue[t].MoldStatus == 'UnAssign') {
                                            moldArr[j].setEnabled(false);
                                        } else {
                                            moldArr[j].setStyle(sap.ui.commons.ButtonStyle.Default);
                                        }
                                    }
                                }
                            }
                            // Setting style for mold buttons - end
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
        }

        function loadInitData(selectdParent, selectdPanel) {
            // Needful code -- start
            // Getting JSON Object from Designer Hierarchy -- Start
            var removeDuplicateArray = [];
            var onChangeLoad = {};
            var viewData = {};
            viewData.EntityName = "DesignerHierarchyDataTest";
            viewData.Projection = {
                DesignerHierarchyName: true,
                DesignerHierarchyType: true,
                JSONHierarchyRecord: true
            };
            viewData.Condition = [{
                ColumnName: "DesignerHierarchyType",
                Value: "Equipments"
            }]
            viewData.OrderBy = [{
                ColumnName: "NodeID",
                Desc: true
            }];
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
                success: function(datavalue) {
                    console.log("DesignerHierarchyDataTest data: ", datavalue);
                    if (datavalue.length > 0) {
                        console.log("DesignerHierarchyDataTest data: in if ", datavalue[0].JSONHierarchyRecord);
                        jsonObj = JSON.parse(datavalue[0].JSONHierarchyRecord);
                        console.log("DesignerHierarchyDataTest data: in if jsonObj ", jsonObj);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                }
            });
            var kp = {};
            var kn = {};
            var temp = null;
            console.log("jsonObj.nodeDataArray.length", jsonObj);
            console.log("jsonObj.nodeDataArray.length 1", jsonObj.nodeDataArray.length);
            for (i = 0; i < jsonObj.nodeDataArray.length; i++) {
                keyArray.push(jsonObj.nodeDataArray[i].key);
                parentArray.push(jsonObj.nodeDataArray[i].parent);
                var k = "";
                var v = "";
                var n = "";
                k = jsonObj.nodeDataArray[i].key;
                v = jsonObj.nodeDataArray[i].parent;
                n = jsonObj.nodeDataArray[i].name;
                kp[k] = v;
                kn[k] = n;
                keyParentArray.push(kp);
                keyNameArray.push(kn);
                if (jsonObj.nodeDataArray[i].name == selectdParent) {
                    console.log('k=jsonObj.nodeDataArray[i].key;', jsonObj.nodeDataArray[i].key);
                    temp = jsonObj.nodeDataArray[i].key;
                }
            }
            console.log('temp val: ', temp);
            console.log('after temp selectdPanel: ', selectdPanel);
            if (selectdPanel == 'Furnes') {
                for (var t = 0; t < machineArr.length; t++) {
                    machineArr[t].setEnabled(false);
                }
            } else if (selectdPanel == 'Machine') {
                for (var t = 0; t < sectionArr.length; t++) {
                    sectionArr[t].setEnabled(false);
                }
            }
            for (var j = 0; j < jsonObj.nodeDataArray.length; j++) {
                if (jsonObj.nodeDataArray[j].parent == temp) {
                    if (selectdPanel == 'Furnes') {
                        for (var t = 0; t < machineArr.length; t++) {
                            if (jsonObj.nodeDataArray[j].name == machineArr[t].getText()) {
                                machineArr[t].setEnabled(true);
                            } else {
                                machineArr[t].setEnabled(false);
                            }
                        }
                    } else if (selectdPanel == 'Machine') {
                        for (var t = 0; t < sectionArr.length; t++) {
                            if (jsonObj.nodeDataArray[j].name == sectionArr[t].getText()) {
                                sectionArr[t].setEnabled(true);
                            }
                        }
                    } else if (selectdPanel == 'Section') {
                        console.log('jsonObj.nodeDataArray[j].name', jsonObj.nodeDataArray[j].name);
                        for (var t = 0; t < moldArr.length; t++) {
                            if (jsonObj.nodeDataArray[j].name == moldArr[t].getText()) {
                                moldArr[t].setEnabled(true);
                                moldArr[t].setStyle(sap.ui.commons.ButtonStyle.Reject);
                            }
                        }
                    }
                }
            }
            // Needful code -- end 
        }

        function loadUnitNumber() {
            ServerResponse.setText("");
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Condition = [{
                ColumnName: "Status",
                Value: ["UNIT_QUEUED", "UNIT_STARTED"],
                ConType: "or"
            }];
            viewData.Projection = {
                UnitKey: {
                    UnitNumber: true
                }
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitDatavalue) {
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        for (var i = 0; i < unitDatavalue.length; i++) {
                            batchNumberDD.addItem(new sap.ui.core.ListItem({
                                text: unitDatavalue[i].UnitKey.UnitNumber
                            }));
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        batchNumberDD.attachChange(function() {
            for (var c = 0; c < forBatchArr.length; c++) {
                for (var b = 0; b < moldArr.length; b++) {
                    if (forBatchArr[c].MoldName == moldArr[b].getText()) {
                        if (forBatchArr[c].MoldStatus == 'Assigned') {
                            moldArr[b].setEnabled(true);
                        } else if (forBatchArr[c].MoldStatus == 'Issued') {
                            moldArr[b].setEnabled(true);
                        }
                    }
                }
            }
            var viewData = {};
            viewData.EntityName = "MoldInventoryHistory";
            viewData.Condition = [{
                ColumnName: "MoldStatus",
                Value: ["Issued", "Assigned", "UnAssign"],
                ConType: "or"
            }, {
                ColumnName: "LOTNumber",
                Value: batchNumberDD.getValue()
            }];
            viewData.Projection = {
                MoldNumber: true,
                MoldStatus: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                    console.log("MoldName data: ", data);
                    console.log("moldArr data: ", moldArr);
                    if (moldArr.length > 0) {
                        moldArr = null;
                        moldArr = [];
                        moldArr.length = 0;
                    }
                    if (data.length > 0) {
                        forBatchArr = null;
                        forBatchArr = [];
                        forBatchArr = data;
                        for (var j = 0; j < data.length; j++) {
                            moldArr[j] = new sap.ui.commons.Button({
                                text: data[j].MoldNumber,
                                width: "150px",
                                height: "50px",
                                //checked: stringToBoolean("1")
                                press: selectedMoldName
                            });
                        }
                        // Build Molds -- start
                        if (moldArr.length > 0) {
                            console.log('Inside row create');
                            var equipLength = moldArr.length;
                            console.log('equipLength', equipLength);
                            var lengthvar = equipLength / 5;
                            console.log('lengthvar', lengthvar);
                            lengthvar = parseInt(lengthvar);
                            console.log('afteeer lengthvar', lengthvar);
                            var secCnt = 0;
                            var secPanlCnt = 1;
                            for (var j = 0; j < moldArr.length; j++) {
                                MoldLayout.createRow(moldArr[j], moldArr[j + 1]);
                                MoldLayout.createRow(moldArr[j + 2], moldArr[j + 3]);
                                MoldPanel.addContent(MoldLayout);
                                j = j + 3;
                                secCnt++;
                                secPanlCnt++;
                            };
                            //setting style for mold buttons - start
                            for (var t = 0; t < moldArr.length; t++) {
                                moldArr[t].setEnabled(false);
                            }
                            for (var j = 0; j < moldArr.length; j++) {
                                for (var t = 0; t < data.length; t++) {
                                    if (moldArr[j].getText() == data[t].MoldNumber) {
                                        moldArr[j].setEnabled(true);
                                        if (data[t].MoldStatus == 'Assigned') {
                                            moldArr[j].setStyle(sap.ui.commons.ButtonStyle.Accept);
                                        } else if (data[t].MoldStatus == 'UnAssign') {
                                            moldArr[j].setEnabled(false);
                                        } else {
                                            moldArr[j].setStyle(sap.ui.commons.ButtonStyle.Default);
                                        }
                                    }
                                }
                            }
                            // Setting style for mold buttons - end
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        console.log("parentNodes of the JSON::-->>" + parNodes);
        var depth = parNodes.length;
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1220px',
            columns: 1,
            widths: ['1220px']
        });
        layoutUnit.removeAllRows();
        // Kishore changes start
        var FurnesLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var FurnesPanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        FurnesPanel.setTitle(new sap.ui.core.Title({
            text: "Furnes Panel "
        }));
        FurnesPanel.removeAllContent();
        var MachineLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var MachinePanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        MachinePanel.setTitle(new sap.ui.core.Title({
            text: "Machine Panel "
        }));
        MachinePanel.removeAllContent();
        var SectionLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var SectionPanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        SectionPanel.setTitle(new sap.ui.core.Title({
            text: "Section Panel "
        }));
        SectionPanel.removeAllContent();
        var MoldLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 2,
            widths: ['180px', '180px']
        });
        var MoldPanel = new sap.ui.commons.Panel({
            width: "400px"
        });
        MoldPanel.setTitle(new sap.ui.core.Title({
            text: "Mold Panel "
        }));
        MoldPanel.removeAllContent();
        // getting data from database for buttons - start
        function buildPanels() {
            FurnesLayout.removeAllRows();
            MachineLayout.removeAllRows();
            SectionLayout.removeAllRows();
            MoldLayout.removeAllRows();
            var viewData = {};
            viewData.EntityName = "Equipment";
            viewData.Condition = [{
                ColumnName: "Category.EquipmentCategoryName",
                Value: ["Furnace", "Machines", "Molds", "Sections"],
                ConType: "or"
            }];
            viewData.Projection = {
                EquipmentName: true,
                EquipmentId: true,
                Category: {
                    EquipmentCategoryName: true
                }
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                    if (sectionArr.length > 0) {
                        sectionArr = null;
                        sectionArr = [];
                        sectionArr.length = 0;
                    }
                    if (furnesArr.length > 0) {
                        furnesArr = null;
                        furnesArr = [];
                        furnesArr.length = 0;
                    }
                    if (machineArr.length > 0) {
                        machineArr = null;
                        machineArr = [];
                        machineArr.length = 0;
                    }
                    if (moldArr.length > 0) {
                        moldArr = null;
                        moldArr = [];
                        moldArr.length = 0;
                    }
                    var j = 0;
                    var k = 0;
                    var l = 0;
                    var m = 0;
                    for (var i = 0; i < data.length; i++) {
                        if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Furnace') {
                            furnesArr[l] = new sap.ui.commons.Button({
                                text: data[i].EquipmentName,
                                width: "150px",
                                height: "50px",
                                press: selectedFurnesName
                            });
                            l++;
                        } else if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Machines') {
                            machineArr[j] = new sap.ui.commons.Button({
                                text: data[i].EquipmentName,
                                width: "150px",
                                height: "50px",
                                enabled: false,
                                press: selectedMachineName
                            });
                            j++
                        } else if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Sections') {
                            sectionArr[k] = new sap.ui.commons.Button({
                                text: data[i].EquipmentName,
                                width: "150px",
                                height: "50px",
                                enabled: false,
                                press: selectedSectionName
                            });
                            k++;
                        } else if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Molds') {
                            if (moldIssueArr != null && moldIssueArr.length > 0) {
                                var tempflag = true;
                                for (var q = 0; q < moldIssueArr.length; q++) {
                                    if (data[i].EquipmentName == moldIssueArr[q].MoldName) {
                                        if (moldIssueArr[q].MoldStatus != 'Issued' && moldIssueArr[q].MoldStatus != 'Assigned' && moldIssueArr[q].MoldStatus != 'UnAssign') {
                                            moldArr[m] = new sap.ui.commons.Button({
                                                text: data[i].EquipmentName,
                                                width: "150px",
                                                height: "50px",
                                                enabled: false,
                                                press: selectedMoldName
                                            });
                                            m++;
                                        }
                                        tempflag = false;
                                    }
                                }
                                if (tempflag) {
                                    moldArr[m] = new sap.ui.commons.Button({
                                        text: data[i].EquipmentName,
                                        width: "150px",
                                        height: "50px",
                                        press: selectedMoldName
                                    });
                                    m++;
                                }
                            } else {
                                moldArr[m] = new sap.ui.commons.Button({
                                    text: data[i].EquipmentName,
                                    width: "150px",
                                    height: "50px",
                                    press: selectedMoldName
                                });
                                m++;
                            }
                        }
                    }
                    if (furnesArr.length > 0) {
                        var equipLength = furnesArr.length;
                        var lengthvar = equipLength / 5;
                        lengthvar = parseInt(lengthvar);
                        var secCnt = 0;
                        var secPanlCnt = 1;
                        for (var j = 0; j < furnesArr.length; j++) {
                            FurnesLayout.createRow(furnesArr[j], furnesArr[j + 1]);
                            FurnesLayout.createRow(furnesArr[j + 2], furnesArr[j + 3]);
                            FurnesPanel.addContent(FurnesLayout);
                            j = j + 3;
                            secCnt++;
                            secPanlCnt++;
                        };
                    }
                    if (machineArr.length > 0) {
                        var equipLength = machineArr.length;
                        var lengthvar = equipLength / 5;
                        lengthvar = parseInt(lengthvar);
                        var secCnt = 0;
                        var secPanlCnt = 1;
                        for (var j = 0; j < machineArr.length; j++) {
                            MachineLayout.createRow(machineArr[j], machineArr[j + 1]);
                            MachineLayout.createRow(machineArr[j + 2], machineArr[j + 3]);
                            MachinePanel.addContent(MachineLayout);
                            j = j + 3;
                            secCnt++;
                            secPanlCnt++;
                        };
                    }
                    if (sectionArr.length > 0) {
                        var equipLength = sectionArr.length;
                        var lengthvar = equipLength / 5;
                        lengthvar = parseInt(lengthvar);
                        var secCnt = 0;
                        var secPanlCnt = 1;
                        for (var j = 0; j < sectionArr.length; j++) {
                            SectionLayout.createRow(sectionArr[j], sectionArr[j + 1]);
                            SectionLayout.createRow(sectionArr[j + 2], sectionArr[j + 3]);
                            SectionPanel.addContent(SectionLayout);
                            j = j + 3;
                            secCnt++;
                            secPanlCnt++;
                        };
                    }
                    if (moldArr.length > 0) {
                        var equipLength = moldArr.length;
                        var lengthvar = equipLength / 5;
                        lengthvar = parseInt(lengthvar);
                        var secCnt = 0;
                        var secPanlCnt = 1;
                        for (var j = 0; j < moldArr.length; j++) {
                            MoldLayout.createRow(moldArr[j], moldArr[j + 1]);
                            MoldLayout.createRow(moldArr[j + 2], moldArr[j + 3]);
                            MoldPanel.addContent(MoldLayout);
                            j = j + 3;
                            secCnt++;
                            secPanlCnt++;
                        };
                    }
                },
                error: function(response) {
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var viewData = {};
        viewData.EntityName = "Equipment";
        viewData.Condition = [{
            ColumnName: "Category.EquipmentCategoryName",
            Value: ["Furnace", "Machines", "Molds", "Sections"],
            ConType: "or"
        }];
        viewData.Projection = {
            EquipmentName: true,
            EquipmentId: true,
            Category: {
                EquipmentCategoryName: true
            }
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                console.log('data : ', data);
                console.log('data: ', data.length);
                if (sectionArr.length > 0) {
                    console.log('Restting equip arry11');
                    sectionArr = null;
                    sectionArr = [];
                    sectionArr.length = 0;
                }
                if (furnesArr.length > 0) {
                    console.log('Restting equip arry11');
                    furnesArr = null;
                    furnesArr = [];
                    furnesArr.length = 0;
                }
                if (machineArr.length > 0) {
                    console.log('Restting equip arry11');
                    machineArr = null;
                    machineArr = [];
                    machineArr.length = 0;
                }
                if (moldArr.length > 0) {
                    console.log('Restting equip arry11');
                    moldArr = null;
                    moldArr = [];
                    moldArr.length = 0;
                }
                var j = 0;
                var k = 0;
                var l = 0;
                var m = 0;
                for (var i = 0; i < data.length; i++) {
                    console.log("Equipments: " + data[i].EquipmentName);
                    console.log("Equipments category: " + data[i].Category.EquipmentCategoryName);
                    if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Furnace') {
                        furnesArr[l] = new sap.ui.commons.Button({
                            text: data[i].EquipmentName,
                            width: "150px",
                            height: "50px",
                            press: selectedFurnesName
                        });
                        l++;
                    } else if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Machines') {
                        machineArr[j] = new sap.ui.commons.Button({
                            text: data[i].EquipmentName,
                            width: "150px",
                            height: "50px",
                            enabled: false,
                            press: selectedMachineName
                        });
                        j++
                    } else if (data[i].Category.EquipmentCategoryName != null && data[i].Category.EquipmentCategoryName != undefined && data[i].Category.EquipmentCategoryName != '' && data[i].Category.EquipmentCategoryName == 'Sections') {
                        sectionArr[k] = new sap.ui.commons.Button({
                            text: data[i].EquipmentName,
                            width: "150px",
                            height: "50px",
                            enabled: false,
                            press: selectedSectionName
                        });
                        k++;
                    }
                }
                if (furnesArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = furnesArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < furnesArr.length; j++) {
                        FurnesLayout.createRow(furnesArr[j], furnesArr[j + 1]);
                        FurnesLayout.createRow(furnesArr[j + 2], furnesArr[j + 3]);
                        FurnesPanel.addContent(FurnesLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
                if (machineArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = machineArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    //var isff =isFloat(lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < machineArr.length; j++) {
                        MachineLayout.createRow(machineArr[j], machineArr[j + 1]);
                        MachineLayout.createRow(machineArr[j + 2], machineArr[j + 3]);
                        MachinePanel.addContent(MachineLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
                if (sectionArr.length > 0) {
                    console.log('Inside row create');
                    var equipLength = sectionArr.length;
                    console.log('equipLength', equipLength);
                    var lengthvar = equipLength / 5;
                    console.log('lengthvar', lengthvar);
                    lengthvar = parseInt(lengthvar);
                    console.log('afteeer lengthvar', lengthvar);
                    var secCnt = 0;
                    var secPanlCnt = 1;
                    for (var j = 0; j < sectionArr.length; j++) {
                        SectionLayout.createRow(sectionArr[j], sectionArr[j + 1]);
                        SectionLayout.createRow(sectionArr[j + 2], sectionArr[j + 3]);
                        SectionPanel.addContent(SectionLayout);
                        j = j + 3;
                        secCnt++;
                        secPanlCnt++;
                    };
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        // Getting data from database for buttons - end
        var SectionCell = new sap.ui.commons.layout.MatrixLayoutCell();
        SectionCell.setColSpan(10);
        SectionCell.addContent(SectionPanel);
        var MoldCell = new sap.ui.commons.layout.MatrixLayoutCell();
        MoldCell.setColSpan(10);
        MoldCell.addContent(MoldPanel);
        var TestLayout3 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1000px',
            columns: 2,
            widths: ['500px', '500px']
        });
        var saveCancelLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 3,
            widths: ['150px', '200px', '150px']
        });
        var unitNumberLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '300px',
            columns: 2,
            widths: ['150px', '150px']
        });
        var AssetMgnmtPanel = new sap.ui.commons.Panel({
            width: "1050px"
        });
        AssetMgnmtPanel.setTitle(new sap.ui.core.Title({
            text: "Asset Management"
        }));
        AssetMgnmtPanel.removeAllContent();
        AssetMgnmtPanel.addContent(AssetMgnmtTable);
        var AssetMgnmtCell = new sap.ui.commons.layout.MatrixLayoutCell();
        AssetMgnmtCell.setColSpan(10);
        AssetMgnmtCell.addContent(AssetMgnmtPanel);
        TestLayout3.createRow(FurnesPanel, MachinePanel);
        TestLayout3.createRow(SectionPanel, MoldPanel);
        saveCancelLayout.createRow(saveButton, unAssignButton, cancelButton);
        unitNumberLayout.createRow(batchNumberLabel, batchNumberDD);
        layoutUnit.createRow(unitNumberLayout);
        layoutUnit.createRow(TestLayout3);
        layoutUnit.createRow(saveCancelLayout);
        layoutUnit.createRow(AssetMgnmtCell);
        // Kihsore Changes end
        return layoutUnit;
    }
});