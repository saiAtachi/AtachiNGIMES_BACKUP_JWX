sap.ui.jsview("com.atachi.base.shopfloor.CreateMTSBatchLot", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.CreateMTSBatchLot";
    },
    createContent: function(oController) {
        // creating layout for unit history.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['160px', '160px', '160px', '160px', '160px', '160px', '100px', '10px']
        });
        var bomflag = false;
        var spflag = false;
        var workflowflag = false;
        var yearInTwoDigits = "";
        var workflowNameValue = null;
        var bomValue = null;
        var partLabel = new sap.ui.commons.Label({
            text: "Select Part Number :",
            labelFor: "partsDropbox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var partDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        partDropBox.setPlaceholder("Select Part Number");
        // this variable is use to create label for select category.
        var dosageLabel = new sap.ui.commons.Label({
            text: "Select Dosage:",
            labelFor: "dosageLabel"
        });
        // this variable is use to create reasonCodes category dropdownBoX.
        var dosageDropBox = new sap.ui.commons.DropdownBox({ maxPopupItems: 8 });
        dosageDropBox.setPlaceholder("Select Dosage");
        console.log("Pharma Values All", PHARMA_DOSAGE.Items);
        for (var index = 0; index < PHARMA_DOSAGE.Items.length; index++) {
            var eachObj = PHARMA_DOSAGE.Items[index];
            console.log("Pharma Values", PHARMA_DOSAGE.Items[index]);
            dosageDropBox.addItem(new sap.ui.core.ListItem({
                text: eachObj.name
            }));
        }
        var amtsLable = new sap.ui.commons.Label({
            text: "Allow Manufactured-to-stock :",
            labelFor: "amtsCB"
        });
        // create check box for amts.
        var amtsCB = new sap.ui.commons.CheckBox({});
        if (ACTIVE_CONFIGURATION_OBJ.AllowManufacturedToStock == "TRUE") {
            amtsCB.setChecked(true);
        } else {
            amtsCB.setChecked(false);
        }
        var rNdLable = new sap.ui.commons.Label({
            text: "R & D Batch :",
            labelFor: "amtsCB"
        });
        // create check box for amts.
        var rNdCB = new sap.ui.commons.CheckBox({});
        rNdCB.setChecked(false);
        var orderNumberLabel = new sap.ui.commons.Label({
            text: "MTS Order Number:"
        });
        var orderNumberTF = new sap.ui.commons.TextField({
            editable: false
        });
        var unitNumberLabel = new sap.ui.commons.Label({
            text: "Batch Lot Number:"
        });
        var unitNumberTF = new sap.ui.commons.TextField({
            editable: false
        });
        // Create App User button
        var createUnitButton = new sap.ui.commons.Button({
            text: "Create Unit",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (partDropBox.getValue() == "Select") {
                    mbox("ERROR", "Part Number", "Please Select The Part Number");
                    return false;
                } else {
                    createUnit();
                }
            }
        });
        var date = new Date();
        var day = date.getDate();
        var monthIndex = date.getMonth();
        var year = date.getFullYear();
        yearInTwoDigits = year.toString().slice(2, 4);
        if (ACTIVE_CONFIGURATION_OBJ.ManufacturedToStockOrder == "Hourly") {
            orderNumberTF.setValue(day + MONTHS_CONSTANT[monthIndex] + year + date.getHours());
        } else {
            orderNumberTF.setValue(day + MONTHS_CONSTANT[monthIndex] + year);
        }
        var prefix = "";
        var PartData = null;
        function dosage() {
            for (var index = 0; index < PHARMA_DOSAGE.Items.length; index++) {
                var eachObj = PHARMA_DOSAGE.Items[index];
                console.log("Pharma Values", PHARMA_DOSAGE.Items[index]);
                dosageDropBox.addItem(new sap.ui.core.ListItem({
                    text: eachObj.name
                }));
            }
        }

        function Clear() {
            if (partDropBox.getValue() == "Select") {
                dosageDropBox.removeAllItems();
            } else {
                dosage();
            }
        }
        partDropBox.attachChange(function() {
            if (partDropBox.getValue() == "Select") {
                Clear();
            } else {
                Clear();
                bomflag = false;
                spflag = false;
                workflowflag = false;
                var bomData = {};
                tempPrefix = partDropBox.getValue().toUpperCase();
                prefix = tempPrefix.slice(0, 2);
                bomData.EntityName = "ConfigurationValues";
                bomData.Condition = [{
                    ColumnName: "EntityName",
                    Value: partDropBox.getValue(),
                }, {
                    ColumnName: "ConfigurationName",
                    Value: CONFIGURATION_NAME,
                }];
                bomData.Projection = {
                    AttributeValues: true,
                };
                bomData.schemaName = schemaPackName;
                bomData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(bomData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        if (data.length > 0) {
                            var tempValue = data[0].AttributeValues;
                            console.log("tempValue" + tempValue);
                            var tempArray = tempValue.split(";");
                            if (tempArray[0] != null && tempArray[0] != "") {
                                bomValue = tempArray[0];
                                bomflag = true;
                            } else {
                                mbox("ERROR", "Bom Not Available", "Bom was not available for the selected Part and Please configure it in Configuration Tab(PartNode).");
                            }
                        } else {
                            mbox("ERROR", "Part Not Available in Configuration", "Part was not configured in Configuration Tab(Part).");
                        }
                    }
                });
                for (var i = 0; i < PartData.length; i++) {
                    if (partDropBox.getValue() == (PartData[i].PartName + "__" + PartData[i].PartRevision)) {
                        if (PartData[i].SpecificationName != undefined && PartData[i].SpecificationName != null && PartData[i].SpecificationName.SpecificationName != undefined) {
                            var spName = PartData[i].SpecificationName.SpecificationName;
                            var spData = {};
                            spData.EntityName = "Specification";
                            spData.Condition = [{
                                ColumnName: "SpecificationName",
                                Value: spName,
                            }];
                            spData.Projection = {
                                WorkFlowName: true,
                            };
                            spData.schemaName = schemaPackName;
                            spData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(spData),
                                dataType: "json",
                                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                success: function(data) {
                                    if (data.length > 0) {
                                        workflowNameValue = data[0].WorkFlowName;
                                        workflowflag = true;
                                    } else {
                                        mbox("ERROR", "WorkflowName Not Available", "WorkflowName was not available for the avaliable Specification in the Part and Please configure it in Designer Tab(Specification).");
                                    }
                                }
                            });
                            spflag = true;
                        } else {
                            mbox("ERROR", "SpecificationName Not Available", "SpecificationName was not available for the selected Part and Please configure it in Designer Tab(Part).");
                        }
                    }
                }
            }
        });

        function createUnit() {
            if (bomflag && spflag && workflowflag) {
                var partValue = partDropBox.getValue();
                var partArray = partValue.split("__");
                var bomArray = bomValue.split("__");
                var dosageObj = null;
                for (var i = 0; i < PHARMA_DOSAGE.Items.length; i += 1) {
                    var result = PHARMA_DOSAGE.Items[i];
                    if (result.name == dosageDropBox.getValue()) {
                        dosageObj = result;
                    }
                }
                if (partArray.length == 2 && bomArray.length == 2) {
                    var viewData = {};
                    viewData.BomName = bomArray[0];
                    viewData.BomRevision = parseInt(bomArray[1]);
                    viewData.PartName = partArray[0];
                    viewData.PartRevision = parseInt(partArray[1]);
                    viewData.OrderNumber = orderNumberTF.getValue();
                    if (rNdCB.getChecked()) viewData.Prefix = "F" + prefix + dosageObj.value + yearInTwoDigits + "/";
                    else viewData.Prefix = prefix + dosageObj.value + yearInTwoDigits + "/";
                    viewData.ContextId = CONTEXT_OBJECT.ContextId;
                    viewData.WorkflowName = workflowNameValue.WorkflowName;
                    viewData.Originator = sessionUserId;
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/CreateMTSLOTByForm.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(response) {
                            console.log("Result==>", response);
                            if (response == "BomItemNotAvailable") {
                                mbox("ERROR", "Bom Items Not Available", "Bom Items not aviliable with the configured Bom in Configuration Tab node-Part");
                            } else {
                                serverResponse.setText("Unit Created and Queued Successfully for " + JSON.stringify(response));
                                createUnitButton.setEnabled(true);
                                unitNumberTF.setValue(response);
                                partDropBox.setValue("");
                                unitNumberTF.setValue("");
                                dosageDropBox.removeAllItems();
                            }
                        }
                    });
                } else {
                    serverResponse.setText("Seleted Part or Linked Bom not valid.");
                }
            } else {
                mbox("ERROR", "Part Missing Information", "Bom Info : " + bomflag + ", Specification Info : " + spflag + ", Workflow Info : " + workflowflag);
            }
        }
        // Loading Parts
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Part";
        oAttributeMapData_part.Condition = [{
            ColumnName: "PartType",
            Value: "PRODUCT",
            ConType: "or"
        }, {
            ColumnName: "PartType",
            Value: "SEMI-FINISHED",
            ConType: "or"
        }];
        oAttributeMapData_part.Projection = {
            PartName: true,
            PartRevision: true,
            UOM: true,
            SpecificationName: {
                SpecificationName: true
            }
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_part),
            dataType: "json",
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            success: function(data) {
                if (data != "") {
                    PartData = data;
                    partDropBox.addItem(new sap.ui.core.ListItem({ text: "Select" }));
                    for (var i = 0; i < data.length; i++) {
                        if (data[i].UOM != "EACH") {
                            partDropBox.addItem(new sap.ui.core.ListItem({
                                text: data[i].PartName + "__" + data[i].PartRevision
                            }));
                        }
                    }
                    try {
                        partDropBox.fireChange();
                    } catch (e) {}
                } else {}
            }
        });
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        layout.createRow(partLabel, partDropBox);
        layout.createRow(dosageLabel, dosageDropBox);
        layout.createRow(amtsLable, amtsCB);
        layout.createRow(rNdLable, rNdCB);
        layout.createRow(orderNumberLabel, orderNumberTF);
        layout.createRow(unitNumberLabel, unitNumberTF);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(4);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        layout.createRow("", createUnitButton);
        return layout;
    }
});