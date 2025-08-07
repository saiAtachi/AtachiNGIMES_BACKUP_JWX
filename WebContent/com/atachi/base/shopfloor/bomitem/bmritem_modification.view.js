sap.ui.jsview("com.atachi.base.shopfloor.bomitem.bmritem_modification", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bomitem.bmritem_modification";
    },
    createContent: function(oController) {
        var imgPanel = new sap.ui.commons.Panel({
            height: "200px"
        });
        var panelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var bmritemNameCombo = null;
        var bmritemNameComboLebel = null;
        var createBmrItemButton = null;
        var deleteBmrItemButton = null;
        var bmrNameLabel = null;
        var brmNameDropBox = null;
        var operationLabel = null;
        var operationDropBox = null;
        var workInstructionLabel1 = null;
        var workInstructionDropBox1 = null;
        var workInstructionLabel2 = null;
        var workInstructionDropBox2 = null;
        var dcsLabel1 = null;
        var dcsDropBox1 = null;
        var dcsLabel2 = null;
        var dcsDropBox2 = null;
        var equipmentLabel1 = null;
        var equipmentDropBox1 = null;
        var equipmentLabel2 = null;
        var equipmentDropBox2 = null;
        var pdsLabel1 = null;
        var pdsDropBox1 = null;
        var ycrLabel1 = null;
        var ycrDropBox1 = null;
        var lccLabel1 = null;
        var lccDropBox1 = null;
        var pdsLabel2 = null;
        var pdsDropBox2 = null;
        var ycrLabel2 = null;
        var ycrDropBox2 = null;
        var lccLabel2 = null;
        var lccDropBox2 = null;
        var pdsLabel3 = null;
        var pdsDropBox3 = null;
        var ycrLabel3 = null;
        var ycrDropBox3 = null;
        var lccLabel3 = null;
        var lccDropBox3 = null;
        var bmrItemFileLabel = null;
        var oFileUploader = null;
        var bmrItemFileLabel1 = null;
        var oFileUploader1 = null;
        bmritemNameFlag = true;
        serQuantityTFFlag = true;
        var operationTemp = null;
        var bmritemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 4,
            widths: ['170px', '170px', '170px', '170px']
        });
        createBmrItemComponents();
        setLayouts();
        console.log("bmrItemName", bmrItemName);
        bmritemNameCombo.setValue(bmrItemName);
        bmritemNameCombo.fireChange();
        // create bmritem components.
        function createBmrItemComponents() {
            bmrItemFileLabel = new sap.ui.commons.Label({
                text: "Upload File1:",
                labelFor: "oFileUploader"
            });
            bmrItemFileLabel1 = new sap.ui.commons.Label({
                text: "Upload File2:",
                labelFor: "oFileUploader1"
            });
            oFileUploader = new sap.ui.commons.FileUploader({
                name: "BmrItem",
                maximumFileSize: 300,
                mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
                fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
                uploadOnChange: false,
                multiple: false,
                uploadUrl: "/" + schemaPackName + "/xsds/designer/BmrItemFileUploadService.xsjs?schemaName="+schemaPackName+"&cdsName="+cdsName,
                fileSizeExceed: function(oEvent) {
                    var sName = oEvent.getParameter("fileName");
                    var fSize = oEvent.getParameter("fileSize");
                    var fLimit = oFileUploader.getMaximumFileSize();
                    sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
                },
                change: function(oEvent) {
                    isFileSelected = true;
                },
                typeMissmatch: function(oEvent) {
                    var sName = oEvent.getParameter("fileName");
                    var sType = oEvent.getParameter("fileType");
                    var sMimeType = oFileUploader.getMimeType();
                    if (!sMimeType) {
                        sMimeType = oFileUploader.getFileType();
                    }
                    sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
                },
            });
            oFileUploader1 = new sap.ui.commons.FileUploader({
                name: "BmrItem1",
                maximumFileSize: 300,
                mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
                fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
                uploadOnChange: false,
                multiple: false,
                uploadUrl: "/" + schemaPackName + "/xsds/designer/BmrItemFileUploadService1.xsjs?schemaName="+schemaPackName+"&cdsName="+cdsName,
                fileSizeExceed: function(oEvent) {
                    var sName = oEvent.getParameter("fileName");
                    var fSize = oEvent.getParameter("fileSize");
                    var fLimit = oFileUploader1.getMaximumFileSize();
                    sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
                },
                change: function(oEvent) {
                    isFileSelected = true;
                },
                typeMissmatch: function(oEvent) {
                    var sName = oEvent.getParameter("fileName");
                    var sType = oEvent.getParameter("fileType");
                    var sMimeType = oFileUploader1.getMimeType();
                    if (!sMimeType) {
                        sMimeType = oFileUploader1.getFileType();
                    }
                    sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
                },
            });
            bmritemNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    bmritemNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "BmrItem Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "BmrItem Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "BmrItem Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "BmrItem Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        bmritemNameFlag = true;
                        bmritemComboDefaultLoad();
                    }
                }
            });
            bmritemNameCombo.setPlaceholder("Enter BmrItem Name");
            bmritemNameCombo.setTooltip("This field should be Alphabet");
            bmritemNameCombo.setEditable(true);
            bmritemNameComboLebel = new sap.ui.commons.Label({
                text: "BmrItem Name:",
                required: true,
                labelFor: "bmritemNameCombo"
            });
            // create bmritem name Components.
            bmritemNameCombo.attachChange(function() {
                clearFields();
                var selectedBmrItemName = bmritemNameCombo.getValue();
                console.log("selectedCombo-" + selectedBmrItemName);
                oFileUploader.removeAllParameters();
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "BmrItemName",
                    value: selectedBmrItemName
                }));
                oFileUploader1.removeAllParameters();
                oFileUploader1.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name: "BmrItemName",
                    value: selectedBmrItemName
                }));
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "BmrItem";
                oAttributeMapData.Projection = {
                    BmrItemName: true,
                    BmrName: {
                        BmrName: true
                    },
                    OperationName: true,
                    WorkInstructionName1: true,
                    WorkInstructionName2: true,
                    EquipmentName1: true,
                    EquipmentName2: true,
                    DCSName1: true,
                    DCSName2: true,
                    LCC1: true,
                    LCC2: true,
                    LCC3: true,
                    PDS1: true,
                    PDS2: true,
                    PDS3: true,
                    YCR1: true,
                    YCR2: true,
                    YCR3: true,
                    FileName: true,
                    FileName1: true
                };
                oAttributeMapData.Condition = [{
                    ColumnName: "BmrItemName",
                    Value: selectedBmrItemName
                }];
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
                    success: function(returnValue) {
                        if (returnValue.length > 0) {
                            singleBmrItemModel = new sap.ui.model.json.JSONModel();
                            singleBmrItemModel.setData({
                                singleBmrItemValues: returnValue[0]
                            });
                            sap.ui.getCore().setModel(singleBmrItemModel, "SingleBmrItemModel");
                            brmNameDropBox.bindValue("SingleBmrItemModel>/singleBmrItemValues/BmrName/BmrName");
                            operationTemp = returnValue[0].BmrName.WorkFlowName;
                            try {
                                brmNameDropBox.fireChange();
                            } catch (e) {}
                            operationDropBox.bindValue("SingleBmrItemModel>/singleBmrItemValues/OperationName");
                            workInstructionDropBox1.bindValue("SingleBmrItemModel>/singleBmrItemValues/WorkInstructionName1");
                            try {
                                workInstructionDropBox1.fireChange();
                            } catch (e) {}
                            workInstructionDropBox2.bindValue("SingleBmrItemModel>/singleBmrItemValues/WorkInstructionName2");
                            equipmentDropBox1.bindValue("SingleBmrItemModel>/singleBmrItemValues/EquipmentName1");
                            try {
                                equipmentDropBox1.fireChange();
                            } catch (e) {}
                            equipmentDropBox2.bindValue("SingleBmrItemModel>/singleBmrItemValues/EquipmentName2");
                            try {
                                equipmentDropBox2.fireChange();
                            } catch (e) {}
                            dcsDropBox1.bindValue("SingleBmrItemModel>/singleBmrItemValues/DCSName1");
                            try {
                                dcsDropBox1.fireChange();
                            } catch (e) {}
                            dcsDropBox2.bindValue("SingleBmrItemModel>/singleBmrItemValues/DCSName2");
                            pdsDropBox1.bindValue("SingleBmrItemModel>/singleBmrItemValues/PDS1");
                            try {
                                pdsDropBox1.fireChange();
                            } catch (e) {}
                            pdsDropBox2.bindValue("SingleBmrItemModel>/singleBmrItemValues/PDS2");
                            pdsDropBox3.bindValue("SingleBmrItemModel>/singleBmrItemValues/PDS3");
                            lccDropBox1.bindValue("SingleBmrItemModel>/singleBmrItemValues/LCC1");
                            try {
                                lccDropBox1.fireChange();
                            } catch (e) {}
                            lccDropBox2.bindValue("SingleBmrItemModel>/singleBmrItemValues/LCC2");
                            lccDropBox3.bindValue("SingleBmrItemModel>/singleBmrItemValues/LCC3");
                            ycrDropBox1.bindValue("SingleBmrItemModel>/singleBmrItemValues/YCR1");
                            try {
                                ycrDropBox1.fireChange();
                            } catch (e) {}
                            ycrDropBox2.bindValue("SingleBmrItemModel>/singleBmrItemValues/YCR2");
                            ycrDropBox3.bindValue("SingleBmrItemModel>/singleBmrItemValues/YCR3");
                            oFileUploader.bindValue("SingleBmrItemModel>/singleBmrItemValues/FileName");
                            try {
                                oFileUploader.fireChange();
                            } catch (e) {}
                        }
                    }
                });
            });
            // Create App User button
            createBmrItemButton = new sap.ui.commons.Button({
                text: "Add BmrItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createBmrItem
            });
            modifyBmrItemButton = new sap.ui.commons.Button({
                text: "Replace BmrItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: modifyBmrItem
            });
            //Delete App User button
            deleteBmrItemButton = new sap.ui.commons.Button({
                text: "Remove BmrItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteBmrItem
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
            bmrNameLabel = new sap.ui.commons.Label({
                text: "Select BmrName:",
                labelFor: "brmNameDropBox"
            });
            brmNameDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            brmNameDropBox.setPlaceholder("Select Workflow");
            operationLabel = new sap.ui.commons.Label({
                text: "Select Operation:",
                labelFor: "operationDropBox"
            });
            operationDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            operationDropBox.setPlaceholder("Select Operation");
            // reasonCodesDescTF.setTooltip("This field must be
            // Alpha Numeric");
            dcsLabel1 = new sap.ui.commons.Label({
                text: "Select Dcs1:",
                labelFor: "Dcs"
            });;
            dcsDropBox1 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            dcsDropBox1.setPlaceholder("Select Dcs1");
            dcsLabel2 = new sap.ui.commons.Label({
                text: "Select Dcs2:",
                labelFor: "Dcs"
            });;
            dcsDropBox2 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            dcsDropBox2.setPlaceholder("Select Dcs2");
            equipmentLabel1 = new sap.ui.commons.Label({
                text: "Select Equipment1:",
                labelFor: "Equipment"
            });;
            equipmentDropBox1 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            equipmentDropBox1.setPlaceholder("Select Equipment1");
            equipmentNameComboTemplate = new sap.ui.core.ListItem({
                text: "{equipmentRows>EquipmentName}"
            });
            equipmentLabel2 = new sap.ui.commons.Label({
                text: "Select Equipment2:",
                labelFor: "Equipment"
            });;
            equipmentDropBox2 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            equipmentDropBox2.setPlaceholder("Select Equipment2");
            equipmentNameComboTemplate = new sap.ui.core.ListItem({
                text: "{equipmentRows>EquipmentName}"
            });
            workInstructionLabel1 = new sap.ui.commons.Label({
                text: "Work Instruction1:",
                labelFor: "workInstructionDropBox1"
            });
            // this variable is use to create reasonCodes mtso
            // dropdownBoX.
            workInstructionDropBox1 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            workInstructionDropBox1.setPlaceholder("Select WorkInstruction1");
            workIntructionComboTemplate = new sap.ui.core.ListItem({
                text: "{workInstructionRows>WorkInstructionName}"
            });
            workInstructionLabel2 = new sap.ui.commons.Label({
                text: "Work Instruction2:",
                labelFor: "workInstructionDropBox2"
            });
            // this variable is use to create reasonCodes mtso
            // dropdownBoX.
            workInstructionDropBox2 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            workInstructionDropBox2.setPlaceholder("Select WorkInstruction");
            //							workInstructionDropBox2.setValue("");
            pdsLabel1 = new sap.ui.commons.Label({
                text: "Select Pds1:",
                labelFor: "Pds"
            });
            pdsDropBox1 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            pdsDropBox1.setPlaceholder("Select Pds1");
            pdsComboTemplate = new sap.ui.core.ListItem({
                text: "{pdsRows>PdsName}"
            });
            pdsLabel2 = new sap.ui.commons.Label({
                text: "Select Pds2:",
                labelFor: "Pds"
            });
            pdsDropBox2 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            pdsDropBox2.setPlaceholder("Select Pds2");
            pdsLabel3 = new sap.ui.commons.Label({
                text: "Select Pds3:",
                labelFor: "Pds"
            });
            pdsDropBox3 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            pdsDropBox3.setPlaceholder("Select Pds3");
            ycrLabel1 = new sap.ui.commons.Label({
                text: "Select Ycr1:",
                labelFor: "Ycr"
            });
            ycrDropBox1 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            ycrDropBox1.setPlaceholder("Select Ycr1");
            ycrComboTemplate = new sap.ui.core.ListItem({
                text: "{ycrRows>YcrName}"
            });
            ycrLabel2 = new sap.ui.commons.Label({
                text: "Select Ycr2:",
                labelFor: "Ycr"
            });
            ycrDropBox2 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            ycrDropBox2.setPlaceholder("Select Ycr2");
            ycrLabel3 = new sap.ui.commons.Label({
                text: "Select Ycr3:",
                labelFor: "Ycr"
            });
            ycrDropBox3 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            ycrDropBox3.setPlaceholder("Select Ycr3");
            lccLabel1 = new sap.ui.commons.Label({
                text: "Select Lcc1:",
                labelFor: "Lcc"
            });
            lccDropBox1 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            lccDropBox1.setPlaceholder("Select Lcc1");
            lccComboTemplate = new sap.ui.core.ListItem({
                text: "{lccRows>LccName}"
            });
            lccLabel2 = new sap.ui.commons.Label({
                text: "Select Lcc2:",
                labelFor: "Lcc"
            });
            lccDropBox2 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            lccDropBox2.setPlaceholder("Select Lcc2");
            lccLabel3 = new sap.ui.commons.Label({
                text: "Select Lcc3:",
                labelFor: "Lcc"
            });
            lccDropBox3 = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            lccDropBox3.setPlaceholder("Select Lcc3");
        }
        equipmentNameComboTemplate1 = new sap.ui.core.ListItem({
            text: "{equipmentRows1>EquipmentName}"
        });
        equipmentDropBox1.attachChange(function() {
            equipmentDropBox2.removeAllItems();
            if (equipmentDropBox1.getValue() != "") {
                var viewData = {};
                viewData.EntityName = "Equipment";
                viewData.Condition = [{
                    ColumnName: "EquipmentName",
                    Value: equipmentDropBox1.getValue()
                }];
                viewData.Projection = {
                    EquipmentName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "EquipmentName",
                    Desc: true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            equipmentDropBox2.addItem(new sap.ui.core.ListItem({
                                text: ""
                            }));
                            for (var i = 0; i < data.length; i++) {
                                equipmentDropBox2.addItem(new sap.ui.core.ListItem({
                                    text: data[i].EquipmentName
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
        });
        bmrTemplate = new sap.ui.core.ListItem({
            text: "{bmrunitRows>BmrName}"
        });

        function Loadbmr() {
            var workFlowMapData = {};
            workFlowMapData.EntityName = "Bmr";
            workFlowMapData.OrderBy = [{
                ColumnName: "BmrName",
                Desc: false
            }];
            workFlowMapData.Projection = {
                BmrName: true
            };
            workFlowModel = new sap.ui.model.json.JSONModel();
            workFlowMapData.schemaName = schemaPackName;
            workFlowMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(workFlowMapData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    workFlowModel.setData({
                        bmrunitRows: data
                    });
                    sap.ui.getCore().setModel(workFlowModel, "bmrunitRows");
                    brmNameDropBox.bindItems("bmrunitRows>/bmrunitRows", bmrTemplate);
                    try {
                        brmNameDropBox.setValue(operationTemp);
                        brmNameDropBox.fireChange();
                    } catch (e) {}
                }
            });
        }
        var operationTemplate = new sap.ui.core.ListItem({
            text: "{operationunitRows>SourceName}"
        });
        brmNameDropBox.attachChange(function() {
            var bmrData = {};
            bmrData.BmrName = this.getValue();
            bmrData.BmrItemName = bmritemNameCombo.getValue();
            bmrData.schemaName = schemaPackName;
            bmrData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/CreateBmrDuplicateRemoval.xsjs",
                contentType: "application/json",
                data: JSON.stringify(bmrData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    operationModel.setData({
                        operationunitRows: data
                    });
                    sap.ui.getCore().setModel(operationModel, "operationunitRows");
                    operationDropBox.bindItems("operationunitRows>/operationunitRows", operationTemplate);
                }
            });
        });
        dcsNameComboTemplate = new sap.ui.core.ListItem({
            text: "{dcsRows>DcsName}"
        });

        function modifyBmrItem() {
            var createJSONData = {};
            var data = {};
            var bmritemName = bmritemNameCombo.getValue();
            var bmrName = brmNameDropBox.getValue();
            var operationName = operationDropBox.getValue();
            objectKeyGlobal = bmritemName;
            if (verifyInputField()) {
                data.BmrItemName = bmritemName;
                data.BmrName = bmrName;
                data.OperationName = operationName;
                data.WorkInstructionName1 = workInstructionDropBox1.getValue();
                data.WorkInstructionName2 = workInstructionDropBox2.getValue();
                data.EquipmentName1 = equipmentDropBox1.getValue();
                data.EquipmentName2 = equipmentDropBox2.getValue();
                data.DCSName1 = dcsDropBox1.getValue();
                data.DCSName2 = dcsDropBox2.getValue();
                data.LCC1 = lccDropBox1.getValue();
                data.LCC2 = lccDropBox2.getValue();
                data.LCC3 = lccDropBox3.getValue();
                data.YCR1 = ycrDropBox1.getValue();
                data.YCR2 = ycrDropBox2.getValue();
                data.YCR3 = ycrDropBox3.getValue();
                data.PDS1 = pdsDropBox1.getValue();
                data.PDS2 = pdsDropBox2.getValue();
                data.PDS3 = pdsDropBox3.getValue();
                data.Cmd = 'Replace';
                data.SessionUser = sessionUserId;
                createJSONData.EntityName = "BmrItem";
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    BmrItemName: bmritemName
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateBmrItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        oFileUploader.attachUploadComplete(function(oEvent) {
                            oFileUploader1.upload();
                            var sResponse = oEvent.getParameter("response");
                            console.log("Response=", sResponse);
                            ServerResponse.setText(sResponse);
                        });
                        oFileUploader1.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            console.log("Response=", sResponse);
                            ServerResponse.setText(sResponse);
                        });
                        oFileUploader.upload();
                        refreshBmrItems();
                    }
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }

        function bmritemComboDefaultLoad() {
            Loadbmr();
            loadWorkInstructionData();
            loadDcsData();
            loadPdsData();
            loadLccData();
            loadYcrData();
            loadequipmentData();
        }

        function clearFields() {
            workInstructionDropBox1.removeAllItems();
            workInstructionDropBox2.removeAllItems();
            dcsDropBox1.removeAllItems();
            dcsDropBox2.removeAllItems();
            pdsDropBox1.removeAllItems();
            pdsDropBox2.removeAllItems();
            pdsDropBox3.removeAllItems();
            lccDropBox1.removeAllItems();
            lccDropBox2.removeAllItems();
            lccDropBox3.removeAllItems();
            ycrDropBox1.removeAllItems();
            ycrDropBox2.removeAllItems();
            ycrDropBox3.removeAllItems();
            equipmentDropBox1.removeAllItems();
            equipmentDropBox2.removeAllItems();
        }

        function loadDcsData() {
            dcsDropBox1.removeAllItems();
            dcsDropBox2.removeAllItems();
            var viewData = {};
            viewData.EntityName = "DataCollectionSet";
            viewData.Condition = {};
            viewData.Projection = {
                DcsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "DcsName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    dcsDropBox1.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        dcsDropBox1.addItem(new sap.ui.core.ListItem({
                            text: data[i].DcsName
                        }));
                    }
                    try {
                        dcsDropBox1.fireChange();
                    } catch (e) {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        dcsNameComboTemplate1 = new sap.ui.core.ListItem({
            text: "{dcsRows1>DcsName}"
        });
        dcsDropBox1.attachChange(function() {
            if (dcsDropBox1.getValue() != "") {
                dcsDropBox2.removeAllItems();
                var viewData = {};
                dcsDropBox2.removeAllItems();
                viewData.EntityName = "DataCollectionSet";
                viewData.Condition = [{
                    ColumnName: "DcsName",
                    Value: dcsDropBox1.getValue()
                }];
                viewData.Projection = {
                    DcsName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "DcsName",
                    Desc: true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        dcsDropBox2.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            dcsDropBox2.addItem(new sap.ui.core.ListItem({
                                text: data[i].DcsName
                            }));
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        // Load Process Data Set 
        pdsNameComboTemplate = new sap.ui.core.ListItem({
            text: "{pdsRows>PdsName}"
        });

        function loadPdsData() {
            pdsDropBox1.removeAllItems();
            pdsDropBox2.removeAllItems();
            pdsDropBox3.removeAllItems();
            var viewData = {};
            viewData.EntityName = "ProcessDataSet";
            viewData.Condition = {};
            viewData.Projection = {
                PdsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "PdsName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    pdsDropBox1.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        pdsDropBox1.addItem(new sap.ui.core.ListItem({
                            text: data[i].PdsName
                        }));
                    }
                    try {
                        pdsDropBox1.fireChange();
                    } catch (e) {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        pdsNameComboTemplate1 = new sap.ui.core.ListItem({
            text: "{pdsRows1>PdsName}"
        });
        pdsDropBox1.attachChange(function() {
            if (pdsDropBox1.getValue() != "") {
                refreshPDS(this.getValue());
                var viewData = {};
                pdsDropBox2.removeAllItems();
                pdsDropBox3.removeAllItems();
                viewData.EntityName = "ProcessDataSet";
                viewData.Condition = [{
                    ColumnName: "PdsName",
                    Value: pdsDropBox1.getValue()
                }];
                viewData.Projection = {
                    PdsName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "PdsName",
                    Desc: true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        pdsDropBox2.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            pdsDropBox2.addItem(new sap.ui.core.ListItem({
                                text: data[i].PdsName
                            }));
                        }
                        try {
                            pdsDropBox2.fireChange();
                        } catch (e) {}
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        pdsDropBox3.attachChange(function() {
            if (pdsDropBox3.getValue() != "") {
                refreshPDS(this.getValue());
            } else {}
        });
        pdsNameComboTemplate2 = new sap.ui.core.ListItem({
            text: "{pdsRows2>PdsName}"
        });
        pdsDropBox2.attachChange(function() {
            if (pdsDropBox2.getValue() != "") {
                refreshPDS(this.getValue());
                var viewData = {};
                pdsDropBox3.removeAllItems();
                viewData.EntityName = "ProcessDataSet";
                viewData.DropBox1 = pdsDropBox1.getValue();
                viewData.DropBox2 = pdsDropBox2.getValue();
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNotWithTwoCondition.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        pdsDropBox3.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            pdsDropBox3.addItem(new sap.ui.core.ListItem({
                                text: data[i].PdsName
                            }));
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        // Load LCC Data
        lccNameComboTemplate = new sap.ui.core.ListItem({
            text: "{lccRows>LccName}"
        });

        function loadLccData() {
            lccDropBox1.removeAllItems();
            lccDropBox2.removeAllItems();
            lccDropBox3.removeAllItems();
            var viewData = {};
            viewData.EntityName = "LineClearanceCheck";
            viewData.Condition = {};
            viewData.Projection = {
                LccName: true
            };
            viewData.OrderBy = [{
                ColumnName: "LccName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    lccDropBox1.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        lccDropBox1.addItem(new sap.ui.core.ListItem({
                            text: data[i].LccName
                        }));
                    }
                    try {
                        lccDropBox1.fireChange();
                    } catch (e) {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        lccNameComboTemplate1 = new sap.ui.core.ListItem({
            text: "{lccRows1>LccName}"
        });
        lccDropBox1.attachChange(function() {
            if (lccDropBox1.getValue() != "") {
                refreshLCC(this.getValue());
                var viewData = {};
                lccDropBox2.removeAllItems();
                lccDropBox3.removeAllItems();
                viewData.EntityName = "LineClearanceCheck";
                viewData.Condition = [{
                    ColumnName: "LccName",
                    Value: lccDropBox1.getValue()
                }];
                viewData.Projection = {
                    LccName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "LccName",
                    Desc: true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        lccDropBox2.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            lccDropBox2.addItem(new sap.ui.core.ListItem({
                                text: data[i].LccName
                            }));
                        }
                        try {
                            lccDropBox2.fireChange();
                        } catch (e) {}
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        lccDropBox2.attachChange(function() {
            if (lccDropBox2.getValue() != "") {
                refreshLCC(this.getValue());
            } else {}
        });
        lccNameComboTemplate2 = new sap.ui.core.ListItem({
            text: "{lccRows2>LccName}"
        });
        lccDropBox2.attachChange(function() {
            if (lccDropBox2.getValue() != "") {
                refreshLCC(this.getValue());
                var viewData = {};
                lccDropBox3.removeAllItems();
                viewData.EntityName = "LineClearanceCheck";
                viewData.DropBox1 = lccDropBox1.getValue();
                viewData.DropBox2 = lccDropBox2.getValue();
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNotWithTwoCondition.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        lccDropBox3.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            lccDropBox3.addItem(new sap.ui.core.ListItem({
                                text: data[i].LccName
                            }));
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        // Load YCR data
        ycrNameComboTemplate = new sap.ui.core.ListItem({
            text: "{ycrRows>YcrName}"
        });

        function loadYcrData() {
            ycrDropBox1.removeAllItems();
            ycrDropBox2.removeAllItems();
            ycrDropBox3.removeAllItems();
            var viewData = {};
            viewData.EntityName = "YCR";
            viewData.Condition = {};
            viewData.Projection = {
                YcrName: true
            };
            viewData.OrderBy = [{
                ColumnName: "YcrName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    ycrDropBox1.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        ycrDropBox1.addItem(new sap.ui.core.ListItem({
                            text: data[i].YcrName
                        }));
                    }
                    try {
                        ycrDropBox1.fireChange();
                    } catch (e) {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        ycrNameComboTemplate1 = new sap.ui.core.ListItem({
            text: "{ycrRows1>YcrName}"
        });
        ycrDropBox1.attachChange(function() {
            if (ycrDropBox1.getValue() != "") {
                refreshYCR(this.getValue());
                var viewData = {};
                ycrDropBox2.removeAllItems();
                ycrDropBox3.removeAllItems();
                viewData.EntityName = "YCR";
                viewData.Condition = [{
                    ColumnName: "YcrName",
                    Value: ycrDropBox1.getValue()
                }];
                viewData.Projection = {
                    YcrName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "YcrName",
                    Desc: true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        ycrDropBox2.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            ycrDropBox2.addItem(new sap.ui.core.ListItem({
                                text: data[i].YcrName
                            }));
                        }
                        try {
                            ycrDropBox2.fireChange();
                        } catch (e) {}
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        ycrDropBox3.attachChange(function() {
            if (ycrDropBox3.getValue() != "") {
                refreshYCR(ycrDropBox3.getValue());
            } else {}
        });
        ycrNameComboTemplate2 = new sap.ui.core.ListItem({
            text: "{ycrRows2>YcrName}"
        });
        ycrDropBox2.attachChange(function() {
            if (ycrDropBox2.getValue() != "") {
                refreshYCR(this.getValue());
                var viewData = {};
                ycrDropBox3.removeAllItems();
                viewData.EntityName = "YCR";
                viewData.DropBox1 = ycrDropBox1.getValue();
                viewData.DropBox2 = ycrDropBox2.getValue();
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNotWithTwoCondition.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        ycrDropBox3.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            ycrDropBox3.addItem(new sap.ui.core.ListItem({
                                text: data[i].YcrName
                            }));
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });
        workIntructionComboTemplate1 = new sap.ui.core.ListItem({
            text: "{workInstructionRows1>WorkInstructionName}"
        });
        workInstructionDropBox2.attachChange(function() {
            if (this.getValue() != "") {
                refreshWI(this.getValue())
            }
        });
        workInstructionDropBox1.attachChange(function() {
            if (workInstructionDropBox1.getValue() != "") {
                refreshWI(this.getValue());
                workInstructionDropBox2.removeAllItems();
                var viewData = {};
                viewData.EntityName = "WorkInstruction";
                viewData.Condition = [{
                    ColumnName: "WorkInstructionName",
                    Value: workInstructionDropBox1.getValue()
                }];
                viewData.Projection = {
                    WorkInstructionName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "WorkInstructionName",
                    Desc: true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        workInstructionDropBox2.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            workInstructionDropBox2.addItem(new sap.ui.core.ListItem({
                                text: data[i].WorkInstructionName
                            }));
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        });

        function loadequipmentData() {
            equipmentDropBox1.removeAllItems();
            var viewData = {};
            viewData.EntityName = "Equipment";
            viewData.Condition = {};
            viewData.Projection = {
                EquipmentName: true
            };
            viewData.OrderBy = [{
                ColumnName: "EquipmentName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    equipmentDropBox1.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        equipmentDropBox1.addItem(new sap.ui.core.ListItem({
                            text: data[i].EquipmentName
                        }));
                    }
                    try {
                        equipmentDropBox1.fireChange();
                    } catch (e) {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loadWorkInstructionData() {
            workInstructionDropBox1.removeAllItems();
            var viewData = {};
            viewData.EntityName = "WorkInstruction";
            viewData.Condition = {};
            viewData.Projection = {
                WorkInstructionName: true
            };
            viewData.OrderBy = [{
                ColumnName: "WorkInstructionName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    workInstructionDropBox1.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        workInstructionDropBox1.addItem(new sap.ui.core.ListItem({
                            text: data[i].WorkInstructionName
                        }));
                    }
                    try {
                        workInstructionDropBox1.fireChange();
                    } catch (e) {}
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function loaddropdownData() {
            dcsNameComboTemplate = new sap.ui.core.ListItem({
                text: "{dcsRows>DcsName}"
            });
            var viewData = {};
            viewData.EntityName = "DataCollectionSet";
            viewData.Condition = {};
            viewData.Projection = {
                DcsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "DcsName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    dcsModel = new sap.ui.model.json.JSONModel();
                    dcsModel.setData({
                        dcsRows: data
                    });
                    sap.ui.getCore().setModel(dcsModel, "dcsRows");
                    dcsDropBox1.bindItems("dcsRows>/dcsRows", dcsNameComboTemplate);
                    dcsDropBox2.bindItems("dcsRows>/dcsRows", dcsNameComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            var viewData = {};
            viewData.EntityName = "ProcessDataSet";
            viewData.Condition = {};
            viewData.Projection = {
                PdsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "PdsName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    pdsModel = new sap.ui.model.json.JSONModel();
                    pdsModel.setData({
                        pdsRows: data
                    });
                    sap.ui.getCore().setModel(pdsModel, "pdsRows");
                    pdsDropBox1.bindItems("pdsRows>/pdsRows", pdsNameComboTemplate);
                    pdsDropBox2.bindItems("pdsRows>/pdsRows", pdsNameComboTemplate);
                    pdsDropBox3.bindItems("pdsRows>/pdsRows", pdsNameComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            var viewData = {};
            viewData.EntityName = "LineClearanceCheck";
            viewData.Condition = {};
            viewData.Projection = {
                LccName: true
            };
            viewData.OrderBy = [{
                ColumnName: "LccName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    lccModel = new sap.ui.model.json.JSONModel();
                    lccModel.setData({
                        lccRows: data
                    });
                    sap.ui.getCore().setModel(lccModel, "lccRows");
                    lccDropBox1.bindItems("lccRows>/lccRows", lccNameComboTemplate);
                    lccDropBox2.bindItems("lccRows>/lccRows", lccNameComboTemplate);
                    lccDropBox3.bindItems("lccRows>/lccRows", lccNameComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            var viewData = {};
            viewData.EntityName = "YCR";
            viewData.Condition = {};
            viewData.Projection = {
                YcrName: true
            };
            viewData.OrderBy = [{
                ColumnName: "YcrName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    ycrModel = new sap.ui.model.json.JSONModel();
                    ycrModel.setData({
                        ycrRows: data
                    });
                    sap.ui.getCore().setModel(ycrModel, "ycrRows");
                    ycrDropBox1.bindItems("ycrRows>/ycrRows", ycrNameComboTemplate);
                    ycrDropBox2.bindItems("ycrRows>/ycrRows", ycrNameComboTemplate);
                    ycrDropBox3.bindItems("ycrRows>/ycrRows", ycrNameComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            var viewData = {};
            viewData.EntityName = "Equipment";
            viewData.Condition = {};
            viewData.Projection = {
                EquipmentName: true
            };
            viewData.OrderBy = [{
                ColumnName: "EquipmentName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    data[0].EquipmentName = "";
                    equipmentModel = new sap.ui.model.json.JSONModel();
                    equipmentModel.setData({
                        equipmentRows: data
                    });
                    sap.ui.getCore().setModel(equipmentModel, "equipmentRows");
                    equipmentDropBox1.bindItems("equipmentRows>/equipmentRows", equipmentNameComboTemplate);
                    equipmentDropBox2.bindItems("equipmentRows>/equipmentRows", equipmentNameComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            workInstructionComboTemplate = new sap.ui.core.ListItem({
                text: "{workinstructionRows>WorkInstructionName}"
            });
            var viewData = {};
            viewData.EntityName = "WorkInstruction";
            viewData.Condition = {};
            viewData.Projection = {
                WorkInstructionName: true
            };
            viewData.OrderBy = [{
                ColumnName: "WorkInstructionName",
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
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    workInstructionModel = new sap.ui.model.json.JSONModel();
                    workInstructionModel.setData({
                        workinstructionRows: data
                    });
                    sap.ui.getCore().setModel(workInstructionModel, "workinstructionRows");
                    WorkInstructionName1.bindItems("workinstructionRows>/workinstructionRows", workInstructionComboTemplate);
                    WorkInstructionName2.bindItems("workinstructionRows>/workinstructionRows", workInstructionComboTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to verify input field
        function verifyInputField() {
            if (!bmritemNameFlag || bmritemNameCombo.getValue() == '') {
                bmritemNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "BmrItem Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        // this function is use to create bmritem
        function createBmrItem() {
            var createJSONData = {};
            var data = {};
            var bmritemName = bmritemNameCombo.getValue();
            var bmrName = brmNameDropBox.getValue();
            var operationName = operationDropBox.getValue();
            objectKeyGlobal = bmritemName;
            if (verifyInputField()) {
                data.BmrItemName = bmritemName;
                data.BmrName = bmrName;
                data.OperationName = operationName;
                data.WorkInstructionName1 = workInstructionDropBox1.getValue();
                data.WorkInstructionName2 = workInstructionDropBox2.getValue();
                data.EquipmentName1 = equipmentDropBox1.getValue();
                data.EquipmentName2 = equipmentDropBox2.getValue();
                data.DCSName1 = dcsDropBox1.getValue();
                data.DCSName2 = dcsDropBox2.getValue();
                data.LCC1 = lccDropBox1.getValue();
                data.LCC2 = lccDropBox2.getValue();
                data.LCC3 = lccDropBox3.getValue();
                data.YCR1 = ycrDropBox1.getValue();
                data.YCR2 = ycrDropBox2.getValue();
                data.YCR3 = ycrDropBox3.getValue();
                data.PDS1 = pdsDropBox1.getValue();
                data.PDS2 = pdsDropBox2.getValue();
                data.PDS3 = pdsDropBox3.getValue();
                data.Cmd = 'Create';
                createJSONData.EntityName = "BmrItem";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    BmrItemName: bmritemName
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateBmrItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        oFileUploader.attachUploadComplete(function(oEvent) {
                            oFileUploader1.upload();
                            var sResponse = oEvent.getParameter("response");
                            console.log("Response=", sResponse);
                            ServerResponse.setText(sResponse);
                        });
                        oFileUploader1.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            console.log("Response=", sResponse);
                            ServerResponse.setText(sResponse);
                        });
                        oFileUploader.upload();
                        refreshBmrItems();
                    }
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        // this function is use to refresh bmritem node
        function refreshBmrItems() {
            var viewData = {};
            viewData.EntityName = "BmrItem";
            viewData.Projection = {
                BmrItemName: true
            };
            viewData.OrderBy = [{
                ColumnName: "BmrItemName",
                Desc: false
            }];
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
                success: function(data) {
                    var bmritemModel = new sap.ui.model.json.JSONModel();
                    bmritemModel.setData({
                        bmritemRows: data
                    });
                    sap.ui.getCore().setModel(bmritemModel, "bmritemModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to delete bmritem
        function deleteBmrItem() {
            var createJSONData = {};
            var bmritemName = bmritemNameCombo.getValue();
            var workflowName = brmNameDropBox.getValue();
            var operationName = operationDropBox.getValue();
            objectKeyGlobal = bmritemName;
            if (verifyInputField()) {
                var data = {};
                data.Cmd = 'Remove';
                createJSONData.JSONEntityData = data;
                createJSONData.EntityName = "BmrItem";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    BmrItemName: bmritemName
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateBmrItems.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        ServerResponse.setText(JSON.stringify(response));
                        refreshBmrItems();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        var bmritemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 1
        });

        function refreshLCC(selectedYcrName) {
            var opertionName = operationDropBox.getValue();
            if (opertionName != null && opertionName != "") {
                var viewData = {};
                viewData.EntityName = "LineClearanceCheckAttribute";
                viewData.Condition = [{
                    ColumnName: "LccName",
                    Value: selectedYcrName
                }, {
                    ColumnName: "ProcessStep",
                    Value: opertionName
                }];
                viewData.OrderBy = [{
                    ColumnName: "LccName",
                    Desc: false
                }];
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
                    success: function(data) {
                        bmritemLayout.removeAllRows();
                        imgPanel.setTitle(new sap.ui.core.Title({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            var freeTextData = new sap.ui.commons.TextView({
                                design: sap.ui.commons.TextViewDesign.H3,
                                text: data[i].AttributeName
                            });
                            imgPanel.setTitle(new sap.ui.core.Title({
                                text: data[i].LccName
                            }));
                            bmritemLayout.createRow(freeTextData);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Select the Operation Name");
            }
        }
        // this function is use to refresh the PDS node
        function refreshPDS(selectedPdsName) {
            var opertionName = operationDropBox.getValue();
            if (opertionName != null && opertionName != "") {
                var viewData = {};
                viewData.EntityName = "ProcessDataSetAttribute";
                viewData.Condition = [{
                    ColumnName: "PdsName",
                    Value: selectedPdsName
                }, {
                    ColumnName: "ProcessStep",
                    Value: opertionName
                }];
                viewData.OrderBy = [{
                    ColumnName: "PdsName",
                    Desc: false
                }];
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
                    success: function(data) {
                        bmritemLayout.removeAllRows();
                        imgPanel.setTitle(new sap.ui.core.Title({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            var freeTextData = new sap.ui.commons.TextView({
                                design: sap.ui.commons.TextViewDesign.H3,
                                text: data[i].AttributeName
                            });
                            imgPanel.setTitle(new sap.ui.core.Title({
                                text: data[i].PdsName
                            }));
                            bmritemLayout.createRow(freeTextData);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Select the Operation Name");
            }
        }
        var wiPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        wiPanelMLC.setColSpan(10);

        function refreshWI(selectedYcrName) {
            var viewData = {};
            var opertionName = operationDropBox.getValue();
            if (opertionName.trim() != null && opertionName.trim() != "") {
                viewData.EntityName = "WorkInstruction";
                viewData.OrderBy = [{
                    ColumnName: "WorkInstructionName",
                    Desc: false
                }];
                viewData.Condition = [{
                    ColumnName: "WorkInstructionName",
                    Value: selectedYcrName
                }];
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
                    success: function(data) {
                        bmritemLayout.removeAllRows();
                        imgPanel.setTitle(new sap.ui.core.Title({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            if (data[i].IsFreeText == "TRUE") {
                                var freeTextData = new sap.ui.commons.TextView({
                                    design: sap.ui.commons.TextViewDesign.H3,
                                    text: data[i].FreeTextArea
                                });
                                imgPanel.setTitle(new sap.ui.core.Title({
                                    text: data[i].WorkInstructionName
                                }));
                                bmritemLayout.createRow(freeTextData);
                            }
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Select the Operation Name");
            }
        }

        function refreshYCR(ycrDropBox) {
            var opertionName = operationDropBox.getValue();
            var viewFilterData = {};
            viewFilterData.EntityName = "YCRAttribute";
            viewFilterData.Condition = [{
                ColumnName: "YcrName",
                Value: ycrDropBox
            }, {
                ColumnName: "ProcessStep",
                Value: opertionName
            }];
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewFilterData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    bmritemLayout.removeAllRows();
                    imgPanel.setTitle(new sap.ui.core.Title({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        var freeTextData = new sap.ui.commons.TextView({
                            design: sap.ui.commons.TextViewDesign.H3,
                            text: data[i].AttributeName
                        });
                        imgPanel.setTitle(new sap.ui.core.Title({
                            text: data[i].YcrName
                        }));
                        bmritemLayout.createRow(freeTextData);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        imgPanel.addContent(bmritemLayout)

        function setLayouts() {
            bmritemModificationLayout.createRow(bmritemNameComboLebel, bmritemNameCombo, bmrNameLabel, brmNameDropBox);
            bmritemModificationLayout.createRow(operationLabel, operationDropBox, workInstructionLabel1, workInstructionDropBox1);
            bmritemModificationLayout.createRow(workInstructionLabel2, workInstructionDropBox2, dcsLabel1, dcsDropBox1);
            bmritemModificationLayout.createRow(dcsLabel2, dcsDropBox2, pdsLabel1, pdsDropBox1);
            bmritemModificationLayout.createRow(pdsLabel2, pdsDropBox2, pdsLabel3, pdsDropBox3);
            bmritemModificationLayout.createRow(lccLabel1, lccDropBox1, lccLabel2, lccDropBox2);
            bmritemModificationLayout.createRow(lccLabel3, lccDropBox3, ycrLabel1, ycrDropBox1);
            bmritemModificationLayout.createRow(ycrLabel2, ycrDropBox2, ycrLabel3, ycrDropBox3);
            bmritemModificationLayout.createRow(equipmentLabel1, equipmentDropBox1, equipmentLabel2, equipmentDropBox2);
            FileUploaderMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            FileUploaderMLC.setColSpan(2);
            FileUploaderMLC.addContent(oFileUploader);
            FileUploaderMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            FileUploaderMLC1.setColSpan(2);
            FileUploaderMLC1.addContent(oFileUploader1);
            bmritemModificationLayout.createRow(bmrItemFileLabel, FileUploaderMLC);
            bmritemModificationLayout.createRow(bmrItemFileLabel1, FileUploaderMLC1);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bmritemModificationLayout.createRow(createBmrItemButton, modifyBmrItemButton, deleteBmrItemButton, serverResponseMLC);
            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC1.setColSpan(4);
            serverResponseMLC1.addContent(imgPanel);
            bmritemModificationLayout.createRow(serverResponseMLC1);
        }
        return bmritemModificationLayout;
    }
});