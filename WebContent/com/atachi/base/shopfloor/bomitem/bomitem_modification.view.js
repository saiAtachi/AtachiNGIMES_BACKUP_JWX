sap.ui.jsview("com.atachi.base.shopfloor.bomitem.bomitem_modification", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bomitem.bomitem_modification";
    },
    createContent: function(oController) {
        var bomItemNameCombo = null;
        var bomItemNameComboLabel = null;
        var bomIdLabel = null;
        var bomIdCombo = null;
        var partIdLabel = null;
        var partIdCombo = null;
        var UomLabel = null;
        var plannedQtyLabel = null;
        var plannedQtyTF = null;
        var PharmaClassificationLabel = null;
        var PharmaClassificationIdCombo = null;
        var levelLabel = null;
        var levelTF = null;
        var OverageLabel = null;
        var overageTF = null;
        var sequenceLabel = null;
        var sequenceTF = null;
        var createBomItemButton = null;
        var cmtLabel = new sap.ui.commons.Label();
        cmtLabel.setText("Enter Comments");
        var cmtText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '450px'
        });
        bomNameFlag = true;
        partNameFlag = true;
        bomItemNameFlag = true;
        alternateBomItemNameFlag = true;
        UomFlag = true;
        transactionIdFlag = true;
        PharmaClassificationFlag = true;
        plannedQtyFlag = true;
        OverageFlag = true;
        consumtionOperationIdFlag = true;
        sequenceFlag = true;
        levelFlag = true;
        createBomItemComponents();
        setLayouts();
        if (objectKeyGlobal != "BomItem") {
            bomItemNameCombo.setValue(objectKeyGlobal);
            try {
                bomItemNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                BomItemName: objectKeyGlobal
            };
        }
        // this function is use to create components of bom item.
        function createBomItemComponents() {
            bomItemNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    bomItemNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_111_BOMITEM_Name_MAX_LENGTH) mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0021_BOMITEM_NAME_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "BomItem Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bomItemNameFlag = true;
                        loadBomItemNameCombo();
                    }
                }
            });
            bomItemNameCombo.setPlaceholder("Enter BomItem");
            bomItemNameCombo.setTooltip("This field should be Alphabet or Numeric");
            bomItemNameCombo.setEditable(false);
            bomItemNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctBomItems>BomItemName}"
            });
            bomItemNameComboLabel = new sap.ui.commons.Label({
                text: "Select or Enter BomItem:",
                required: true,
                labelFor: "bomItemNameCombo"
            });
            if (objectKeyGlobal != null) {
                bomItemNameCombo.setValue(objectKeyGlobal);
                try {
                    bomItemNameCombo.fireChange();
                } catch (exception) {
                    console.log("Ignore this Message=" + exception.message);
                }
            } else {
                bomItemNameCombo.setValue("");
            }
            bomIdLabel = new sap.ui.commons.Label({
                text: "Select Bom :",
                required: true,
                labelFor: "bomIdCombo"
            });
            bomIdCombo = new sap.ui.commons.DropdownBox();
            bomIdCombo.setEditable(true);
            bomIdCombo.setTooltip("Select Bom");
            // this is use to create text field for Bom Name.
            bomIdCombo = new sap.ui.commons.DropdownBox({
                change: function() {
                    bomNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Bom Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_111_BOMITEM_Name_MAX_LENGTH) mbox("ERROR", "Bom Name", ValidationMessages.ATA_0021_BOMITEM_NAME_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Bom Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bomNameFlag = true;
                    }
                }
            });;
            bomIdTemplate = new sap.ui.core.ListItem({
                text: "{bomCombine>BomId}"
            });
            partIdLabel = new sap.ui.commons.Label({
                text: "Select Part :",
                required: true,
                labelFor: "partIdCombo"
            });
            partIdCombo = new sap.ui.commons.DropdownBox();
            partIdCombo.setEditable(true);
            partIdCombo.setTooltip("Select Part");
            partIdTemplate = new sap.ui.core.ListItem({
                text: "{partCombine>PartId}"
            });
            UomLabel = new sap.ui.commons.Label({
                text: ""
            });
            PharmaClassificationLabel = new sap.ui.commons.Label({
                text: "PharmaClassification :",
                required: true,
                labelFor: "PharmaClassificationIdCombo"
            });
            PharmaClassificationIdCombo = new sap.ui.commons.DropdownBox();
            PharmaClassificationIdCombo.setEditable(true);
            PharmaClassificationIdCombo.setTooltip("Select PharmaClassification Name");
            for (var i = 0; i < BomItemClassification.length; i++) {
                PharmaClassificationIdCombo.addItem(new sap.ui.core.ListItem({
                    text: BomItemClassification[i]
                }));
            }
            plannedQtyLabel = new sap.ui.commons.Label({
                text: "Enter Planned Qty:",
                required: true,
                labelFor: "plannedQtyTF"
            });
            // this is use to create text field for Planned Qty.
            plannedQtyTF = new sap.ui.commons.TextField({
                change: function() {
                    var Plannedqty = plannedQtyTF.getValue().split("__");
                    plannedQtyFlagPlannedqty = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_113_BOMITEM_PLANNEDQTY_MAX_LENGTH) mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0023_BOMITEM_PLANNEDQRY_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                    else if (parseFloat(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Level Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        plannedQtyFlag = true;
                    }
                }
            });
            plannedQtyTF.setPlaceholder("Enter Planned Qty");
            plannedQtyTF.setTooltip("This field must be Float");
            //Plannedqty = plannedQtyTF.setValue((Plannedqty*overageTF/100)+100); 
            //this is use to create text field for Overage.
            OverageLabel = new sap.ui.commons.Label({
                text: "Overage%:",
                labelFor: "overageTF"
            });
            overageTF = new sap.ui.commons.TextField({
                change: function() {
                    OverageFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_169_BOMITEM_OverAge_MAX_LENGTH) mbox("ERROR", "Overage", ValidationMessages.ATA_0093_BOMITEM_OVERAGE_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_205_FLOAT)) mbox("ERROR", "Overage", ValidationMessages.ATA_0024_FLOAT);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Overage Greater than Zero");
                    else {
                        var plannedQty = parseFloat(plannedQtyTF.getValue());
                        var calculated = (plannedQty * parseFloat(currentValue)) / 100;
                        plannedQtyTF.setValue(calculated + plannedQty);
                        this.setValueState(sap.ui.core.ValueState.Success);
                        OverageFlag = true;
                    }
                }
            });
            overageTF.setPlaceholder("Overage");
            overageTF.setTooltip("This field must be Float value");
            sequenceLabel = new sap.ui.commons.Label({
                text: "Enter Sequence:",
                labelFor: "sequenceTF"
            });
            //  this is use to create text field for Sequence.
            sequenceTF = new sap.ui.commons.TextField({
                change: function() {
                    sequenceFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_115_BOMITEM_Sequence_MAX_LENGTH) mbox("ERROR", "Sequence", ValidationMessages.ATA_0026_BOMITEM_SEQUENCE_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Sequence", ValidationMessages.ATA_009_NUMERIC);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Level Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        sequenceFlag = true;
                    }
                }
            });
            sequenceTF.setPlaceholder("Enter Sequence");
            sequenceTF.setTooltip("This field must be Numeric");
            levelLabel = new sap.ui.commons.Label({
                text: "Enter Level:",
                labelFor: "levelTF"
            });
            //  this is use to create text field for Level.
            levelTF = new sap.ui.commons.TextField({
                change: function() {
                    sequenceFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_115_BOMITEM_Level_MAX_LENGTH) mbox("ERROR", "Level", ValidationMessages.ATA_0027_BOMITEM_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_202_NUMERIC)) mbox("ERROR", "Level", ValidationMessages.ATA_009_NUMERIC);
                    else if (parseInt(currentValue) <= 0) mbox("ERROR", "Level", "Please Enter Level Greater than Zero");
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        sequenceFlag = true;
                    }
                }
            });
            levelTF.setPlaceholder("Enter Level");
            levelTF.setTooltip("This field must be Numeric");
            // Create App User button
            createBomItemButton = new sap.ui.commons.Button({
                text: "Modify Item",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createBomItem
            });
            partIdCombo.attachChange(function() {
                var selectedPartName = partIdCombo.getValue();
                console.log("selectedPartName-" + selectedPartName);
                // Loading Alternate Parts
                var oAttributeMapData_Apart = {};
                oAttributeMapData_Apart.EntityName = "Part";
                oAttributeMapData_Apart.PartName = selectedPartName;
                oAttributeMapData_Apart.Condition = [{
                    ColumnName: "PartType",
                    Value: "COMPONENT",
                    ConType: "or"
                }, {
                    ColumnName: "PartType",
                    Value: "SEMI-FINISHED",
                    ConType: "or"
                }, {
                    ColumnName: "UOM",
                    Value: "",
                    ConType: "and"
                }];
                oAttributeMapData_Apart.Projection = {
                    PartName: true,
                    PartRevision: true,
                    UOM: true
                };
                oAttributeMapData_Apart.schemaName = schemaPackName;
                oAttributeMapData_Apart.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectAlternatePartByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData_Apart),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != null && data.length !== 1) {
                            for (var i = 0; i < data.length; i++) {
                                var partNameValue = data[i].PartName + "__" + data[i].PartRevision;
                                if (partNameValue !== selectedPartName) {}
                                UomLabel.setText(data[0].UOM);
                            }
                        } else {
                            mbox("INFO", "Alternate Part Not Available", "Alternate Part Not Available");
                        }
                    }
                });
            });
            //  this is use to load select bom item data.
            bomItemNameCombo.attachChange(function() {
                bomItemReplaceChangeModel = new sap.ui.model.json.JSONModel();
                clearFields();
                selectedBomItemName = bomItemNameCombo.getValue();
                console.log("selectedCombo-" + selectedBomItemName);
                singleBomItemModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "BomItem";
                oAttributeMapData.Condition = [{
                    ColumnName: "BomItemName",
                    Value: selectedBomItemName
                }];
                oAttributeMapData.Projection = {
                    BomItemName: true,
                    PlannedQty: true,
                    OverAge: true,
                    Level: true,
                    Sequence: true,
                    BomKey: {
                        BomName: true,
                        BomRevision: true
                    },
                    PartKey: {
                        PartName: true,
                        PartRevision: true,
                        UOM: true
                    },
                    Classification: true,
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
                        if (data.length > 0) {
                            console.log('bomItemModel-' + data);
                            bomItemReplaceChangeModel.setData({
                                BomItemValues: data[0]
                            });
                            console.log('bomItemReplaceChangeModel-' + bomItemReplaceChangeModel.getJSON());
                            sap.ui.getCore().setModel(bomItemReplaceChangeModel, "bomItemReplaceChangeModel");
                            bomIdCombo.setValue(data[0].BomKey.BomName + "__" + data[0].BomKey.BomRevision);
                            if (data[0].PartKey) {
                                UomLabel.setText(data[0].PartKey.UOM);
                                plannedQtyTF.setValue(data[0].PlannedQty);
                                overageTF.setValue(data[0].OverAge);
                                levelTF.setValue(data[0].Level);
                                sequenceTF.setValue(data[0].Sequence);
                                PharmaClassificationIdCombo.setValue(data[0].Classification);
                                partIdCombo.setValue(data[0].PartKey.PartName + "__" + data[0].PartKey.PartRevision);
                                try {
                                    partIdCombo.fireChange();
                                } catch (exception) {
                                    console.log("Ignore this Message=" + exception.message);
                                }
                            }
                        } else {
                            try {
                                partIdCombo.fireChange();
                            } catch (exception) {
                                console.log("Ignore this Message=" + exception.message);
                            }
                            plannedQtyTF.setValue("");
                            overageTF.setValue("");
                            levelTF.setValue("");
                            sequenceTF.setValue("");
                        }
                    }
                });
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }

        function clearFields() {
            bomIdCombo.removeAllItems();
            partIdCombo.removeAllItems();
        }
        // this field is use to verify input field
        function verifyInputField() {
            if (!bomItemNameFlag || bomItemNameCombo.getValue() == '') {
                bomItemNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (bomItemNameCombo.getValue().charAt("0") == " ") {
                bomItemNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "BomItem Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!bomNameFlag || bomIdCombo.getValue() == '') {
                bomIdCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Part Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!partNameFlag || partIdCombo.getValue() == '') {
                partIdCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Part Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!plannedQtyFlag || plannedQtyTF.getValue() == '') {
                plannedQtyTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Planned Qty", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!plannedQtyFlag || plannedQtyTF.getValue().length > 7) {
                plannedQtyTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Planned Qty", "This field length must be lessthan or equal to 7 Number !");
                return false;
            }
            return true;
        }
        // this fnction is use to create bom item
        function createBomItem() {
            if (verifyInputField()) {
                var bomsplit = partValue.split("__");
                var partsplit = partIdCombo.getValue().split("__");
                var oJSONEntityData = {
                    SubEntity: "Bom",
                    Key: {
                        BomName: bomsplit[0],
                        BomRevision: parseInt(bomsplit[1])
                    }
                };
                var oJSONEntityData1 = {
                    SubEntity: "Part",
                    Key: {
                        PartName: partsplit[0],
                        PartRevision: parseInt(partsplit[1])
                    }
                };
                if (objectKeyGlobal != null) {
                    var bomData = {};
                    var createJSONData = {};
                    bomData.BomItemName = objectKeyGlobal;
                    bomData.BomKey = oJSONEntityData;
                    bomData.PartKey = oJSONEntityData1;
                    bomData.PlannedQty = plannedQtyTF.getValue();
                    bomData.Overage = overageTF.getValue();
                    bomData.Sequence = parseInt(sequenceTF.getValue());
                    bomData.Level = parseInt(levelTF.getValue());
                    bomData.Classification = PharmaClassificationIdCombo.getValue();
                    bomData.Comments = cmtText.getValue();
                    bomData.SessionUser = sessionUserId;
                    bomData.Cmd = 'Replace';
                    createJSONData.EntityName = "BomItem";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = bomData;
                    createJSONData.KeyData = {
                        BomItemName: objectKeyGlobal
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsBomService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(createJSONData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            bomconsumptionPlanTable.clearSelection();
                            ServerResponse.setText(data);
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                }
            } else {
                ServerResponse.setText("Please Enter All the values");
            }
        }

        function refresh() {
            bomItemNameCombo.setValue("");
            bomIdCombo.setValue("");
            partIdCombo.setValue("");
            PharmaClassificationIdCombo.setValue("");
            plannedQtyTF.setValue("");
            overageTF.setValue("");
            sequenceTF.setValue("");
            levelTF.setValue("");
        }
        // this function is use to refresh bom item node.
        // this function is use to load bom into bom name combo box.
        function loadBomItemNameCombo() {
            // Loading Boms
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Bom";
            oAttributeMapData.Condition = {};
            oAttributeMapData.Projection = {
                BomName: true,
                BomRevision: true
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
                    if (data != "") {
                        for (var i = 0; i < data.length; i++) {
                            bomIdCombo.addItem(new sap.ui.core.ListItem({
                                text: data[i].BomName + "__" + data[i].BomRevision
                            }));
                        }
                    } else {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            // Loading Parts
            var oAttributeMapData_part = {};
            oAttributeMapData_part.EntityName = "Part";
            oAttributeMapData_part.Condition = [{
                ColumnName: "PartType",
                Value: "RAW MATERIAL",
                ConType: "or"
            }, {
                ColumnName: "PartType",
                Value: "SEMI-FINISHED",
                ConType: "or"
            }];
            oAttributeMapData_part.Projection = {
                PartName: true,
                PartRevision: true
            };
            oAttributeMapData_part.schemaName = schemaPackName;
            oAttributeMapData_part.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData_part),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data != "") {
                        for (var i = 0; i < data.length; i++) {
                            partIdCombo.addItem(new sap.ui.core.ListItem({
                                text: data[i].PartName + "__" + data[i].PartRevision
                            }));
                        }
                    } else {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of bom item ui
        function setLayouts() {
            bomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '480px',
                columns: 2,
                widths: ['160px', '320px']
            });
            bomItemModificationLayout.createRow(bomItemNameComboLabel, bomItemNameCombo);
            bomItemModificationLayout.createRow(bomIdLabel, bomIdCombo);
            bomItemModificationLayout.createRow(partIdLabel, partIdCombo);
            bomItemModificationLayout.createRow(PharmaClassificationLabel, PharmaClassificationIdCombo);
            bomItemModificationLayout.createRow(plannedQtyLabel, plannedQtyTF, UomLabel);
            bomItemModificationLayout.createRow(OverageLabel, overageTF);
            bomItemModificationLayout.createRow(sequenceLabel, sequenceTF);
            bomItemModificationLayout.createRow(levelLabel, levelTF);
            bomItemModificationLayout.createRow(cmtLabel, cmtText);
            bomItemModificationLayout.createRow(createBomItemButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bomItemModificationLayout.createRow(serverResponseMLC);
        }
        return bomItemModificationLayout;
    }
});