sap.ui.jsview("com.atachi.base.designer.bmritem.bmritem_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.bmritem.bmritem_modification";
    },
    createContent: function(oController) {
        var bmritemNameCombo 	   	  = null;
        var bmritemNameComboLebel     = null;
        var createBmrItemButton       = null;
        var deleteBmrItemButton       = null;
        var bmrNameLabel              = null;
        var operationLabel            = null;
        var operationDropBox          = null;
        var workInstructionLabel1  	  = null;
        var workInstructionDropBoxOne = null;
        var workInstructionLabel2     = null;
        var workInstructionDropBoxTwo = null;
        var dcsLabel1                 = null;
        var dcsDropBoxOne             = null;
        var dcsLabel2                 = null;
        var dcsDropBoxTwo             = null;
        var equipmentLabel1           = null;
        var equipmentDropBoxOne       = null;
        var equipmentLabel2           = null;
        var equipmentDropBoxTwo       = null;
        var pdsLabel1                 = null;
        var pdsDropBoxOne             = null;
        var ycrLabel1                 = null;
        var ycrDropBoxOne             = null;
        var lccLabel1                 = null;
        var lccDropBoxOne             = null;
        var pdsLabel2                 = null;
        var pdsDropBoxTwo             = null;
        var ycrLabel2                 = null;
        var ycrDropBoxTwo             = null;
        var lccLabel2                 = null;
        var lccDropBoxTwo             = null;
        var pdsLabel3                 = null;
        var pdsDropBoxThree           = null;
        var ycrLabel3                 = null;
        var ycrDropBoxThree           = null;
        var lccLabel3                 = null;
        var lccDropBoxThree           = null;
        var bmrItemFileLabel          = null;
        var oFileUploader             = null;
        var bmrItemFileLabel1         = null;
        var oFileUploader1            = null;
        bmritemNameFlag               = true;
        serQuantityTFFlag             = true;
        var operationTemp             = null;
        var bmritemModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width      : '680px',
            columns    : 4,
            widths     : ['170px', '170px', '170px', '170px']
        });
        createBmrItemComponents();
        setLayouts();
        if (objectKeyGlobal != 'BmrItem') {
            bmritemNameValue = objectKeyGlobal;
            try {
                console.log("Ok" + bmritemNameValue);
                bmritemNameCombo.setValue(bmritemNameValue);
                bmritemNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                BmrItemName: bmritemNameValue
            };
        }
        // create bmritem components.
        function createBmrItemComponents() {
            bmrItemFileLabel = new sap.ui.commons.Label({
                text    : "Upload File1:",
                labelFor: "oFileUploader"
            });
            bmrItemFileLabel1 = new sap.ui.commons.Label({
                text    : "Upload File2:",
                labelFor: "oFileUploader1"
            });
            oFileUploader = new sap.ui.commons.FileUploader({
                name           : "BmrItem",
                maximumFileSize: 300,
                mimeType       : "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
                fileType       : "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
                uploadOnChange : false,
                multiple       : false,
                uploadUrl      : "/"+schemaPackName+"/xsds/designer/BmrItemFileUploadService.xsjs?schemaName="+schemaPackName+"&cdsName="+cdsName,
                fileSizeExceed : function(oEvent) {
                    var sName  = oEvent.getParameter("fileName");
                    var fSize  = oEvent.getParameter("fileSize");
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
                name           : "BmrItem1",
                maximumFileSize: 300,
                mimeType       : "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
                fileType       : "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
                uploadOnChange : false,
                multiple       : false,
                uploadUrl      : "/"+schemaPackName+"/xsds/designer/BmrItemFileUploadService1.xsjs?schemaName="+schemaPackName+"&cdsName="+cdsName,
                fileSizeExceed : function(oEvent) {
                    var sName  = oEvent.getParameter("fileName");
                    var fSize  = oEvent.getParameter("fileSize");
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
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "BmrItem Name", ValidationMessages.ATA_0101_BMRITEMNAME_LEVEL_LENGTH_MAX_ERROR);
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
                text    : "BmrItem Name:",
                required: true,
                labelFor: "bmritemNameCombo"
            });
            bmritemNameCombo.attachChange(function() {
                clearFields();
                var selectedBmrItemName = bmritemNameCombo.getValue();
                console.log("selectedCombo-" + selectedBmrItemName);
                oFileUploader.removeAllParameters();
                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name : "BmrItemName",
                    value: selectedBmrItemName
                }));
                oFileUploader1.removeAllParameters();
                oFileUploader1.addParameter(new sap.ui.unified.FileUploaderParameter({
                    name : "BmrItemName",
                    value: selectedBmrItemName
                }));
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "BmrItem";
                oAttributeMapData.Projection = {
                    BmrItemName: true,
                    BmrName: {
                        WorkFlowName: true
                    },
                    OperationName: true,
                    WorkInstructionName1: true,
                    WorkInstructionName2: true,
                    EquipmentName1: true,
                    EquipmentName2: true,
                    BmrName: true,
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
                    YCR3: true
                };
                oAttributeMapData.Condition = [{
                    ColumnName: "BmrItemName",
                    Value     : selectedBmrItemName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(oAttributeMapData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(returnValue) {
                        if (returnValue.length > 0) {
                            singleBmrItemModel = new sap.ui.model.json.JSONModel();
                            singleBmrItemModel.setData({
                                singleBmrItemValues: returnValue[0]
                            });
                            sap.ui.getCore().setModel(singleBmrItemModel, "SingleBmrItemModel");
                            brmNameDropBox.bindValue("SingleBmrItemModel>/singleBmrItemValues/BmrName/BmrName");
                            operationDropBox.addItem(new sap.ui.core.ListItem({
                                text: returnValue[0].OperationName
                            }));
                            workInstructionDropBoxOne.bindValue("SingleBmrItemModel>/singleBmrItemValues/WorkInstructionName1");
                            try {
                                workInstructionDropBoxOne.fireChange();
                            } catch (e) {}
                            workInstructionDropBoxTwo.bindValue("SingleBmrItemModel>/singleBmrItemValues/WorkInstructionName2");
                            equipmentDropBoxOne.bindValue("SingleBmrItemModel>/singleBmrItemValues/EquipmentName1");
                            try {
                                equipmentDropBoxOne.fireChange();
                            } catch (e) {}
                            equipmentDropBoxTwo.bindValue("SingleBmrItemModel>/singleBmrItemValues/EquipmentName2");
                            dcsDropBoxOne.bindValue("SingleBmrItemModel>/singleBmrItemValues/DCSName1");
                            try {
                                dcsDropBoxOne.fireChange();
                            } catch (e) {}
                            dcsDropBoxTwo.bindValue("SingleBmrItemModel>/singleBmrItemValues/DCSName2");
                            pdsDropBoxOne.bindValue("SingleBmrItemModel>/singleBmrItemValues/PDS1");
                            try {
                                pdsDropBoxOne.fireChange();
                            } catch (e) {}
                            pdsDropBoxTwo.bindValue("SingleBmrItemModel>/singleBmrItemValues/PDS2");
                            pdsDropBoxThree.bindValue("SingleBmrItemModel>/singleBmrItemValues/PDS3");
                            lccDropBoxOne.bindValue("SingleBmrItemModel>/singleBmrItemValues/LCC1");
                            try {
                                lccDropBoxOne.fireChange();
                            } catch (e) {}
                            lccDropBoxTwo.bindValue("SingleBmrItemModel>/singleBmrItemValues/LCC2");
                            lccDropBoxThree.bindValue("SingleBmrItemModel>/singleBmrItemValues/LCC3");
                            ycrDropBoxOne.bindValue("SingleBmrItemModel>/singleBmrItemValues/YCR1");
                            try {
                                ycrDropBoxOne.fireChange();
                            } catch (e) {}
                            ycrDropBoxTwo.bindValue("SingleBmrItemModel>/singleBmrItemValues/YCR2");
                            ycrDropBoxThree.bindValue("SingleBmrItemModel>/singleBmrItemValues/YCR3");
                        } else {
                            brmNameDropBox.setValue("Select");
                            operationDropBox.setValue("");
                        }
                    }
                });
            });
            createBmrItemButton = new sap.ui.commons.Button({
                text: "Add / Modify BmrItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    var AA = brmNameDropBox.getValue();
                    var BB = operationDropBox.getValue();
                    var CC = workInstructionDropBoxOne.getValue();
                    var DD = workInstructionDropBoxTwo.getValue();
                    var EE = dcsDropBoxOne.getValue();
                    var FF = dcsDropBoxTwo.getValue();
                    var GG = pdsDropBoxOne.getValue();
                    var HH = pdsDropBoxTwo.getValue();
                    var II = pdsDropBoxThree.getValue();
                    var JJ = lccDropBoxOne.getValue();
                    var KK = lccDropBoxTwo.getValue();
                    var LL = lccDropBoxThree.getValue();
                    var MM = ycrDropBoxOne.getValue();
                    var NN = ycrDropBoxTwo.getValue();
                    var OO = ycrDropBoxThree.getValue();
                    var JK = equipmentDropBoxOne.getValue();
                    var JA = equipmentDropBoxTwo.getValue();
                    if (AA.trim() == "Select") {
                        mbox("INFORMATION", "brmName", "Please Select The Bmr Name");
                        return false;
                    } else if (BB.trim() == "Select") {
                        mbox("INFORMATION", "Operation", "Please Select The Operation");
                        return false;
                    } else if (CC.trim() == "Select") {
                        mbox("INFORMATION", "workInstruction 1", "Please Select The workInstruction 1");
                        return false;
                    } else if (DD.trim() == "Select") {
                        mbox("INFORMATION", "workInstruction 2", "Please Select The workInstruction 2");
                        return false;
                    } else if (EE.trim() == "Select") {
                        mbox("INFORMATION", "Dcs 1", "Please Select The Dcs 1");
                        return false;
                    } else if (FF.trim() == "Select") {
                        mbox("INFORMATION", "Dcs 2", "Please Select The Dcs 2");
                        return false;
                    } else if (GG.trim() == "Select") {
                        mbox("INFORMATION", "PDS 1", "Please Select The PDS 2");
                        return false;
                    } else if (HH.trim() == "Select") {
                        mbox("INFORMATION", "PDS 2", "Please Select The PDS 2");
                        return false;
                    } else if (II.trim() == "Select") {
                        mbox("INFORMATION", "PDS 3", "Please Select The PDS 3");
                        return false;
                    } else if (JJ.trim() == "Select") {
                        mbox("INFORMATION", "LCC 1", "Please Select The LCC 1");
                        return false;
                    } else if (KK.trim() == "Select") {
                        mbox("INFORMATION", "LCC 2", "Please Select The LCC 2");
                        return false;
                    } else if (LL.trim() == "Select") {
                        mbox("INFORMATION", "LCC 3", "Please Select The LCC 3");
                        return false;
                    } else if (MM.trim() == "Select") {
                        mbox("INFORMATION", "YCR 1", "Please Select The YCR 1");
                        return false;
                    } else if (NN.trim() == "Select") {
                        mbox("INFORMATION", "YCR 2", "Please Select The YCR 2");
                        return false;
                    } else if (OO.trim() == "Select") {
                        mbox("INFORMATION", "YCR 3", "Please Select The YCR 3");
                        return false;
                    } else if (JK.trim() == "Select") {
                        mbox("INFORMATION", "EquipmentBox 1", "Please Select The EquipmentBox 1");
                        return false;
                    } else if (JA.trim() == "Select") {
                        mbox("INFORMATION", "Equipment Box 2", "Please Select The Equipment Box 2");
                        return false;
                    } else {
                        if (BB.trim() != "" && BB.trim() != null) {
                            createBmrItem();
                        } else {
                            mbox("INFORMATION", "Operation", "Please Select The Operation");
                            return false;
                        }
                    }
                }
            });
            // Delete App User button
            deleteBmrItemButton = new sap.ui.commons.Button({
                text : "Remove BmrItem",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteBmrItem
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
            bmrNameLabel = new sap.ui.commons.Label({
                text    : "Select BmrName:",
                labelFor: "brmNameDropBox"
            });
            brmNameDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            brmNameDropBox.setPlaceholder("Select Workflow");
            operationLabel = new sap.ui.commons.Label({
                text    : "Select Operation:",
                labelFor: "operationDropBox"
            });
            operationDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            operationDropBox.setPlaceholder("Select Operation");
            dcsLabel1 = new sap.ui.commons.Label({
                text    : "Select Dcs1:",
                labelFor: "Dcs"
            });;
            dcsDropBoxOne = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            dcsDropBoxOne.setPlaceholder("Select Dcs1");
            dcsLabel2 = new sap.ui.commons.Label({
                text    : "Select Dcs2:",
                labelFor: "Dcs"
            });;
            dcsDropBoxTwo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            dcsDropBoxTwo.setPlaceholder("Select Dcs2");
            equipmentLabel1 = new sap.ui.commons.Label({
                text    : "Select Equipment1:",
                labelFor: "Equipment"
            });;
            equipmentDropBoxOne = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            equipmentDropBoxOne.setPlaceholder("Select Equipment1");
            equipmentNameComboTemplate = new sap.ui.core.ListItem({
                text: "{equipmentRows>EquipmentName}"
            });
            equipmentLabel2 = new sap.ui.commons.Label({
                text    : "Select Equipment2:",
                labelFor: "Equipment"
            });;
            equipmentDropBoxTwo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            equipmentDropBoxTwo.setPlaceholder("Select Equipment2");
            workInstructionLabel1 = new sap.ui.commons.Label({
                text    : "Work Instruction1:",
                labelFor: "workInstructionDropBoxOne"
            });
            workInstructionDropBoxOne = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            workInstructionDropBoxOne.setPlaceholder("Select WorkInstruction1");
            workIntructionComboTemplate = new sap.ui.core.ListItem({
                text: "{workInstructionRows>WorkInstructionName}"
            });
            workInstructionLabel2 = new sap.ui.commons.Label({
                text    : "Work Instruction2:",
                labelFor: "workInstructionDropBoxTwo"
            });
            workInstructionDropBoxTwo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            workInstructionDropBoxTwo.setPlaceholder("Select WorkInstruction");
            pdsLabel1 = new sap.ui.commons.Label({
                text    : "Select Pds1:",
                labelFor: "Pds"
            });
            pdsDropBoxOne = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            pdsDropBoxOne.setPlaceholder("Select Pds1");
            pdsComboTemplate = new sap.ui.core.ListItem({
                text: "{pdsRows>PdsName}"
            });
            pdsLabel2 = new sap.ui.commons.Label({
                text    : "Select Pds2:",
                labelFor: "Pds"
            });
            pdsDropBoxTwo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            pdsDropBoxTwo.setPlaceholder("Select Pds2");
            pdsLabel3 = new sap.ui.commons.Label({
                text    : "Select Pds3:",
                labelFor: "Pds"
            });
            pdsDropBoxThree = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            pdsDropBoxThree.setPlaceholder("Select Pds3");
            ycrLabel1 = new sap.ui.commons.Label({
                text    : "Select Ycr1:",
                labelFor: "Ycr"
            });
            ycrDropBoxOne = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            ycrDropBoxOne.setPlaceholder("Select Ycr1");
            ycrComboTemplate = new sap.ui.core.ListItem({
                text: "{ycrRows>YcrName}"
            });
            ycrLabel2 = new sap.ui.commons.Label({
                text    : "Select Ycr2:",
                labelFor: "Ycr"
            });
            ycrDropBoxTwo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            ycrDropBoxTwo.setPlaceholder("Select Ycr2");
            ycrLabel3 = new sap.ui.commons.Label({
                text    : "Select Ycr3:",
                labelFor: "Ycr"
            });
            ycrDropBoxThree = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            ycrDropBoxThree.setPlaceholder("Select Ycr3");
            lccLabel1 = new sap.ui.commons.Label({
                text: "Select Lcc1:",
                labelFor: "Lcc"
            });
            lccDropBoxOne = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            lccDropBoxOne.setPlaceholder("Select Lcc1");
            lccComboTemplate = new sap.ui.core.ListItem({
                text: "{lccRows>LccName}"
            });
            lccLabel2 = new sap.ui.commons.Label({
                text    : "Select Lcc2:",
                labelFor: "Lcc"
            });
            lccDropBoxTwo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            lccDropBoxTwo.setPlaceholder("Select Lcc2");
            lccLabel3 = new sap.ui.commons.Label({
                text    : "Select Lcc3:",
                labelFor: "Lcc"
            });
            lccDropBoxThree = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            lccDropBoxThree.setPlaceholder("Select Lcc3");
        }
        equipmentNameComboTemplate1 = new sap.ui.core.ListItem({
            text: "{equipmentRows1>EquipmentName}"
        });
        equipmentDropBoxOne.attachChange(function() {
            equipmentDropBoxTwo.removeAllItems();
            if (equipmentDropBoxOne.getValue() != "") {
                var viewData = {};
                viewData.EntityName = "Equipment";
                viewData.Condition = [{
                    ColumnName: "EquipmentName",
                    Value     : equipmentDropBoxOne.getValue()
                }];
                viewData.Projection = {
                    EquipmentName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "EquipmentName",
                    Desc      : true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        if (data.length > 0) {
                            equipmentDropBoxTwo.addItem(new sap.ui.core.ListItem({
                                text: ""
                            }));
                            for (var i = 0; i < data.length; i++) {
                                equipmentDropBoxTwo.addItem(new sap.ui.core.ListItem({
                                    text: data[i].EquipmentName
                                }));
                            }
                            equipmentDropBoxTwo.setValue("");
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
            workFlowMapData.schemaName = schemaPackName;
            workFlowMapData.cdsName = cdsName;
            workFlowModel = new sap.ui.model.json.JSONModel();
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(workFlowMapData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    console.log('>>>>>>' + data);
                    var obj = {};
                    obj.BmrName = "Select";
                    data.splice(0, 0, obj);
                    console.log("data issssss" + data.join());
                    workFlowModel.setData({
                        bmrunitRows: data
                    });
                    sap.ui.getCore().setModel(workFlowModel, "bmrunitRows");
                    brmNameDropBox.bindItems("bmrunitRows>/bmrunitRows", bmrTemplate);
                    try {
                        brmNameDropBox.setValue(operationTemp);
                    } catch (e) {}
                }
            });
        }
        var operationTemplate = new sap.ui.core.ListItem({
            text: "{operationunitRows>SourceName}"
        });
        brmNameDropBox.attachChange(function() {
            if (brmNameDropBox.getValue() == "Select") {
                operationDropBox.unbindItems();
                return false;
            }
            var bmrData = {};
            bmrData.BmrName = this.getValue();
            console.log("bmrImteValue", this.getValue())
            bmrData.BmrItemName = bmritemNameCombo.getValue();
            bmrData.schemaName = schemaPackName;
            bmrData.cdsName = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/CreateBmrDuplicateRemoval.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(bmrData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    if (data.length > 0) operationDropBox.setEnabled(true)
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
        Loadbmr();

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
            workInstructionDropBoxOne.removeAllItems();
            workInstructionDropBoxTwo.removeAllItems();
            dcsDropBoxOne.removeAllItems();
            dcsDropBoxTwo.removeAllItems();
            pdsDropBoxOne.removeAllItems();
            pdsDropBoxTwo.removeAllItems();
            pdsDropBoxThree.removeAllItems();
            lccDropBoxOne.removeAllItems();
            lccDropBoxTwo.removeAllItems();
            lccDropBoxThree.removeAllItems();
            ycrDropBoxOne.removeAllItems();
            ycrDropBoxTwo.removeAllItems();
            ycrDropBoxThree.removeAllItems();
            equipmentDropBoxOne.removeAllItems();
            equipmentDropBoxTwo.removeAllItems();
            operationDropBox.removeAllItems();
        }

        function loadDcsData() {
            dcsDropBoxOne.removeAllItems();
            dcsDropBoxTwo.removeAllItems();
            var viewData = {};
            viewData.EntityName = "DataCollectionSet";
            viewData.Condition = {};
            viewData.Projection = {
                DcsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "DcsName",
                Desc      : true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    dcsDropBoxOne.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        dcsDropBoxOne.addItem(new sap.ui.core.ListItem({
                            text: data[i].DcsName
                        }));
                    }
                    try {
                        dcsDropBoxOne.fireChange();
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
        dcsDropBoxOne.attachChange(function() {
            if (dcsDropBoxOne.getValue() != "") {
                dcsDropBoxTwo.removeAllItems();
                var viewData = {};
                dcsDropBoxTwo.removeAllItems();
                viewData.EntityName = "DataCollectionSet";
                viewData.Condition = [{
                    ColumnName: "DcsName",
                    Value: dcsDropBoxOne.getValue()
                }];
                viewData.Projection = {
                    DcsName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "DcsName",
                    Desc      : true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        dcsDropBoxTwo.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            dcsDropBoxTwo.addItem(new sap.ui.core.ListItem({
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
        pdsNameComboTemplate = new sap.ui.core.ListItem({
            text: "{pdsRows>PdsName}"
        });

        function loadPdsData() {
            pdsDropBoxOne.removeAllItems();
            pdsDropBoxTwo.removeAllItems();
            pdsDropBoxThree.removeAllItems();
            var viewData = {};
            viewData.EntityName = "ProcessDataSet";
            viewData.Condition = {};
            viewData.Projection = {
                PdsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "PdsName",
                Desc      : true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success		: function(data) {
                    pdsDropBoxOne.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        pdsDropBoxOne.addItem(new sap.ui.core.ListItem({
                            text: data[i].PdsName
                        }));
                    }
                    try {
                        pdsDropBoxOne.fireChange();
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
        pdsDropBoxOne.attachChange(function() {
            if (pdsDropBoxOne.getValue() != "") {
                var viewData = {};
                pdsDropBoxTwo.removeAllItems();
                pdsDropBoxThree.removeAllItems();
                viewData.EntityName = "ProcessDataSet";
                viewData.Condition = [{
                    ColumnName: "PdsName",
                    Value     : pdsDropBoxOne.getValue()
                }];
                viewData.Projection = {
                    PdsName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "PdsName",
                    Desc      : true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName    = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        pdsDropBoxTwo.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            pdsDropBoxTwo.addItem(new sap.ui.core.ListItem({
                                text: data[i].PdsName
                            }));
                        }
                        try {
                            pdsDropBoxTwo.fireChange();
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
        pdsNameComboTemplate2 = new sap.ui.core.ListItem({
            text: "{pdsRows2>PdsName}"
        });
        pdsDropBoxTwo.attachChange(function() {
            if (pdsDropBoxTwo.getValue() != "") {
                var viewData = {};
                pdsDropBoxThree.removeAllItems();
                viewData.EntityName = "ProcessDataSet";
                viewData.DropBox1 = pdsDropBoxOne.getValue();
                viewData.DropBox2 = pdsDropBoxTwo.getValue();
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNotWithTwoCondition.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        pdsDropBoxThree.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            pdsDropBoxThree.addItem(new sap.ui.core.ListItem({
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
        lccNameComboTemplate = new sap.ui.core.ListItem({
            text: "{lccRows>LccName}"
        });

        function loadLccData() {
            lccDropBoxOne.removeAllItems();
            lccDropBoxTwo.removeAllItems();
            lccDropBoxThree.removeAllItems();
            var viewData = {};
            viewData.EntityName = "LineClearanceCheck";
            viewData.Condition = {};
            viewData.Projection = {
                LccName: true
            };
            viewData.OrderBy = [{
                ColumnName: "LccName",
                Desc      : true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    lccDropBoxOne.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        lccDropBoxOne.addItem(new sap.ui.core.ListItem({
                            text: data[i].LccName
                        }));
                    }
                    try {
                        lccDropBoxOne.fireChange();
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
        lccDropBoxOne.attachChange(function() {
            if (lccDropBoxOne.getValue() != "") {
                var viewData = {};
                lccDropBoxTwo.removeAllItems();
                lccDropBoxThree.removeAllItems();
                viewData.EntityName = "LineClearanceCheck";
                viewData.Condition = [{
                    ColumnName: "LccName",
                    Value     : lccDropBoxOne.getValue()
                }];
                viewData.Projection = {
                    LccName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "LccName",
                    Desc      : true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName    = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        lccDropBoxTwo.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            lccDropBoxTwo.addItem(new sap.ui.core.ListItem({
                                text: data[i].LccName
                            }));
                        }
                        try {
                            lccDropBoxTwo.fireChange();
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
        lccNameComboTemplate2 = new sap.ui.core.ListItem({
            text: "{lccRows2>LccName}"
        });
        lccDropBoxTwo.attachChange(function() {
            if (lccDropBoxTwo.getValue() != "") {
                var viewData = {};
                lccDropBoxThree.removeAllItems();
                viewData.EntityName = "LineClearanceCheck";
                viewData.DropBox1 = lccDropBoxOne.getValue();
                viewData.DropBox2 = lccDropBoxTwo.getValue();
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNotWithTwoCondition.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        lccDropBoxThree.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            lccDropBoxThree.addItem(new sap.ui.core.ListItem({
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
        ycrNameComboTemplate = new sap.ui.core.ListItem({
            text: "{ycrRows>YcrName}"
        });

        function loadYcrData() {
            ycrDropBoxOne.removeAllItems();
            ycrDropBoxTwo.removeAllItems();
            ycrDropBoxThree.removeAllItems();
            var viewData = {};
            viewData.EntityName = "YCR";
            viewData.Condition = {};
            viewData.Projection = {
                YcrName: true
            };
            viewData.OrderBy = [{
                ColumnName: "YcrName",
                Desc      : true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    ycrDropBoxOne.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        ycrDropBoxOne.addItem(new sap.ui.core.ListItem({
                            text: data[i].YcrName
                        }));
                    }
                    try {
                        ycrDropBoxOne.fireChange();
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
        ycrDropBoxOne.attachChange(function() {
            if (ycrDropBoxOne.getValue() != "") {
                var viewData = {};
                ycrDropBoxTwo.removeAllItems();
                ycrDropBoxThree.removeAllItems();
                viewData.EntityName = "YCR";
                viewData.Condition = [{
                    ColumnName: "YcrName",
                    Value      : ycrDropBoxOne.getValue()
                }];
                viewData.Projection = {
                    YcrName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "YcrName",
                    Desc      : true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        ycrDropBoxTwo.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            ycrDropBoxTwo.addItem(new sap.ui.core.ListItem({
                                text: data[i].YcrName
                            }));
                        }
                        try {
                            ycrDropBoxTwo.fireChange();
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
        ycrNameComboTemplate2 = new sap.ui.core.ListItem({
            text: "{ycrRows2>YcrName}"
        });
        ycrDropBoxTwo.attachChange(function() {
            if (ycrDropBoxTwo.getValue() != "") {
                var viewData = {};
                ycrDropBoxThree.removeAllItems();
                viewData.EntityName = "YCR";
                viewData.DropBox1 = ycrDropBoxOne.getValue();
                viewData.DropBox2 = ycrDropBoxTwo.getValue();
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNotWithTwoCondition.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        ycrDropBoxThree.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            ycrDropBoxThree.addItem(new sap.ui.core.ListItem({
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
        workInstructionDropBoxOne.attachChange(function() {
            if (workInstructionDropBoxOne.getValue() != "") {
                workInstructionDropBoxTwo.removeAllItems();
                var viewData = {};
                viewData.EntityName = "WorkInstruction";
                viewData.Condition = [{
                    ColumnName: "WorkInstructionName",
                    Value: workInstructionDropBoxOne.getValue()
                }];
                viewData.Projection = {
                    WorkInstructionName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "WorkInstructionName",
                    Desc      : true
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryServiceNot.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        workInstructionDropBoxTwo.addItem(new sap.ui.core.ListItem({
                            text: ""
                        }));
                        for (var i = 0; i < data.length; i++) {
                            workInstructionDropBoxTwo.addItem(new sap.ui.core.ListItem({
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
            equipmentDropBoxOne.removeAllItems();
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
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    equipmentDropBoxOne.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        equipmentDropBoxOne.addItem(new sap.ui.core.ListItem({
                            text: data[i].EquipmentName
                        }));
                    }
                    try {
                        equipmentDropBoxOne.fireChange();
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
            workInstructionDropBoxOne.removeAllItems();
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
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    workInstructionDropBoxOne.addItem(new sap.ui.core.ListItem({
                        text: ""
                    }));
                    for (var i = 0; i < data.length; i++) {
                        workInstructionDropBoxOne.addItem(new sap.ui.core.ListItem({
                            text: data[i].WorkInstructionName
                        }));
                    }
                    try {
                        workInstructionDropBoxOne.fireChange();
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
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    dcsModel = new sap.ui.model.json.JSONModel();
                    dcsModel.setData({
                        dcsRows: data
                    });
                    sap.ui.getCore().setModel(dcsModel, "dcsRows");
                    dcsDropBoxOne.bindItems("dcsRows>/dcsRows", dcsNameComboTemplate);
                    dcsDropBoxTwo.bindItems("dcsRows>/dcsRows", dcsNameComboTemplate);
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
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    pdsModel = new sap.ui.model.json.JSONModel();
                    pdsModel.setData({
                        pdsRows: data
                    });
                    sap.ui.getCore().setModel(pdsModel, "pdsRows");
                    pdsDropBoxOne.bindItems("pdsRows>/pdsRows", pdsNameComboTemplate);
                    pdsDropBoxTwo.bindItems("pdsRows>/pdsRows", pdsNameComboTemplate);
                    pdsDropBoxThree.bindItems("pdsRows>/pdsRows", pdsNameComboTemplate);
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
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    lccModel = new sap.ui.model.json.JSONModel();
                    lccModel.setData({
                        lccRows: data
                    });
                    sap.ui.getCore().setModel(lccModel, "lccRows");
                    lccDropBoxOne.bindItems("lccRows>/lccRows", lccNameComboTemplate);
                    lccDropBoxTwo.bindItems("lccRows>/lccRows", lccNameComboTemplate);
                    lccDropBoxThree.bindItems("lccRows>/lccRows", lccNameComboTemplate);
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
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    ycrModel = new sap.ui.model.json.JSONModel();
                    ycrModel.setData({
                        ycrRows: data
                    });
                    sap.ui.getCore().setModel(ycrModel, "ycrRows");
                    ycrDropBoxOne.bindItems("ycrRows>/ycrRows", ycrNameComboTemplate);
                    ycrDropBoxTwo.bindItems("ycrRows>/ycrRows", ycrNameComboTemplate);
                    ycrDropBoxThree.bindItems("ycrRows>/ycrRows", ycrNameComboTemplate);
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
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    data[0].EquipmentName = "";
                    equipmentModel = new sap.ui.model.json.JSONModel();
                    equipmentModel.setData({
                        equipmentRows: data
                    });
                    sap.ui.getCore().setModel(equipmentModel, "equipmentRows");
                    equipmentDropBoxOne.bindItems("equipmentRows>/equipmentRows", equipmentNameComboTemplate);
                    equipmentDropBoxTwo.bindItems("equipmentRows>/equipmentRows", equipmentNameComboTemplate);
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
            viewData.Condition  = {};
            viewData.Projection = {
                WorkInstructionName: true
            };
            viewData.OrderBy = [{
                ColumnName: "WorkInstructionName",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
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
                var oJSONEntityData = {
                    SubEntity: "Bmr",
                    Key: {
                        BmrName: bmrName
                    }
                };
                data.BmrName = oJSONEntityData;
                data.OperationName = operationName;
                data.WorkInstructionName1 = workInstructionDropBoxOne.getValue();
                data.WorkInstructionName2 = workInstructionDropBoxTwo.getValue();
                data.EquipmentName1 = equipmentDropBoxOne.getValue();
                data.EquipmentName2 = equipmentDropBoxTwo.getValue();
                data.DCSName1 = dcsDropBoxOne.getValue();
                data.DCSName2 = dcsDropBoxTwo.getValue();
                data.LCC1 = lccDropBoxOne.getValue();
                data.LCC2 = lccDropBoxTwo.getValue();
                data.LCC3 = lccDropBoxThree.getValue();
                data.YCR1 = ycrDropBoxOne.getValue();
                data.YCR2 = ycrDropBoxTwo.getValue();
                data.YCR3 = ycrDropBoxThree.getValue();
                data.PDS1 = pdsDropBoxOne.getValue();
                data.PDS2 = pdsDropBoxTwo.getValue();
                data.PDS3 = pdsDropBoxThree.getValue();
                createJSONData.EntityName = "BmrItem";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    BmrItemName: bmritemName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(createJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(response) {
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
            viewData.cdsName    = cdsName;
            $.ajax({
                type			: "POST",
                url				: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(viewData),
                dataType		: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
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
                createJSONData.EntityName = "BmrItem";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    BmrItemName: bmritemName,
                    WorkFlowName: workflowName,
                    OperationName: operationName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type			: "POST",
                    url				: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(createJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshBmrItems();
                    },
                    error			: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        // this function is use to set layout of bmritem
        function setLayouts() {
            bmritemModificationLayout.createRow(bmritemNameComboLebel, bmritemNameCombo, bmrNameLabel, brmNameDropBox);
            bmritemModificationLayout.createRow(operationLabel, operationDropBox, workInstructionLabel1, workInstructionDropBoxOne);
            bmritemModificationLayout.createRow(workInstructionLabel2, workInstructionDropBoxTwo, dcsLabel1, dcsDropBoxOne);
            bmritemModificationLayout.createRow(dcsLabel2, dcsDropBoxTwo, pdsLabel1, pdsDropBoxOne);
            bmritemModificationLayout.createRow(pdsLabel2, pdsDropBoxTwo, pdsLabel3, pdsDropBoxThree);
            bmritemModificationLayout.createRow(lccLabel1, lccDropBoxOne, lccLabel2, lccDropBoxTwo);
            bmritemModificationLayout.createRow(lccLabel3, lccDropBoxThree, ycrLabel1, ycrDropBoxOne);
            bmritemModificationLayout.createRow(ycrLabel2, ycrDropBoxTwo, ycrLabel3, ycrDropBoxThree);
            bmritemModificationLayout.createRow(equipmentLabel1, equipmentDropBoxOne, equipmentLabel2, equipmentDropBoxTwo);
            FileUploaderMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            FileUploaderMLC.setColSpan(2);
            FileUploaderMLC.addContent(oFileUploader);
            FileUploaderMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
            FileUploaderMLC1.setColSpan(2);
            FileUploaderMLC1.addContent(oFileUploader1);
            bmritemModificationLayout.createRow(bmrItemFileLabel, FileUploaderMLC);
            bmritemModificationLayout.createRow(bmrItemFileLabel1, FileUploaderMLC1);
            bmritemModificationLayout.createRow(createBmrItemButton, deleteBmrItemButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bmritemModificationLayout.createRow(serverResponseMLC);
        }
        return bmritemModificationLayout;
    }
});