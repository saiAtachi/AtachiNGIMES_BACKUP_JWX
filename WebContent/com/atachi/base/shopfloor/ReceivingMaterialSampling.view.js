sap.ui.jsview("com.atachi.base.shopfloor.ReceivingMaterialSampling", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ReceivingMaterialSampling";
    },
    createContent: function(oController) {
        var materialCols = {
            "cols": [{
                "ColumnName": "Part Name",
                "BindingAttribute": "PartNumber"
            }, {
                "ColumnName": "Part Revision",
                "BindingAttribute": "PartRevision"
            }, {
                "ColumnName": "PO Number",
                "BindingAttribute": "PONumber"
            }, {
                "ColumnName": "Receiving Batch Number",
                "BindingAttribute": "BatchNumber"
            }, {
                "ColumnName": "QC Status",
                "BindingAttribute": "QCStatus"
            }, {
                "ColumnName": "UOM",
                "BindingAttribute": "UOM"
            }, {
                "ColumnName": "Received Quantity",
                "BindingAttribute": "ReceivedQuantity"
            }, {
                "ColumnName": "Received Date",
                "BindingAttribute": "RecievedDate"
            }, {
                "ColumnName": "Manufactured Date",
                "BindingAttribute": "ManufacturedDate"
            }, {
                "ColumnName": "Expiry Date",
                "BindingAttribute": "ExpiryDate"
            }, ]
        };
        var data = {
            dataValue: new Date(),
            
        };
        
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            widths: ['120px', '180px', '120px', '180px', '120px', '180px', '120px']
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var approveQuantityFlag = true;
        var lossQtyflag = true;
        var approvedQtyFlag = true;
        var pSerialNumberflag = true;
        var partNumberflag = true;
        var equipmentNameflag = true;
        var testResultLabel = null;
        var testResultCombo = null;
        var retestDateText = null;
        var retestDateLabel = null;
        var approveQuantityLabel = null;
        var approveQuantityText = null;
        var samplingPlanCombo = null;
        var testEquipmentText = null;
        var samplingSizeText = null;
        var equipmentNameText = null;
        var samplingStageText = null;
        var samplingPlanLabel = null;
        var testEquipmentLabel = null;
        var samplingSizeLabel = null;
        var samplingStageLabel = null;
        var equipmentNameLabel = null;
        var samplingPlanCombo = null;
        var receivingBatchLabel = null;
        var receivingBatchIdCombo = null;
        var partNumberLabel = null;
        var partnumberText = null;
        var receivedsizeLabel = null;
        var receivedquantityText = null;
        var partmasterKey = null;
        
        
        
        var materialMasterDataTable = new sap.ui.table.DataTable({
            // width: "50%",
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        materialMasterDataTable.setWidth("1500px");
        loadMaterialMaster();
        receivingBatchLabel = new sap.ui.commons.Label({
            text: "Receiving Batch :",
            required : true
        });
        receivingBatchIdCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        receivingBatchIdCombo.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        receivingBatchIdCombo.setPlaceholder("Select Batch Number");
        receivingBatchIdCombo.attachChange(function() {
            console.log("Inside");
            if (receivingBatchIdCombo.getValue() == "Select") {
                Clear();
            } else {
            	ServerResponse.setText("");
            	samplingPlanCombo.setValue("");
                approveQuantityText.setValue('');
                equipmentNameText.setValue("");
                samplingSizeText.setValue("");
                samplingStageText.setValue("");
                retestDateText.setValueState(sap.ui.core.ValueState.None);
                partnumberText.removeAllItems();
                var selectedreceivingBatch = receivingBatchIdCombo.getValue();
                console.log(selectedreceivingBatch);
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "MaterialMaster";
                oAttributeMapData.Condition = [{
                    ColumnName: "BatchNumber",
                    Value: selectedreceivingBatch
                }, {
                    ColumnName: "QCStatus",
                    Value: 'OPEN'
                }];
                oAttributeMapData.Projection = {
                    PartNumber: true,
                    PartRevision: true,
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
                                partnumberText.addItem(new sap.ui.core.ListItem({
                                    text: data[i].PartNumber + "__" + data[i].PartRevision
                                }));
                            }
                            try {
                                partnumberText.fireChange();
                            } catch (e) {}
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

        function loadBatchNumbers() {
            receivingBatchIdCombo.removeAllItems();
            var viewData = {};
            viewData.EntityName = "MaterialMaster";
            viewData.Condition = [{
                ColumnName: "QCStatus",
                Value: 'OPEN'
            }];
            viewData.Projection = {
                BatchNumber: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    receivingBatchIdCombo.addItem(new sap.ui.core.ListItem({
                        text: "Select"
                    }));
                    for (var k = 0; k < datavalue.length; k++) {
                        receivingBatchIdCombo.addItem(new sap.ui.core.ListItem({
                            text: datavalue[k].BatchNumber
                        }));
                    }
                    try {
                        receivingBatchIdCombo.fireChange();
                    } catch (e) {}
                }
            });
        }
        partNumberLabel = new sap.ui.commons.Label({
            text: "Part Number:"
        });
        partnumberText = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        partnumberText.setPlaceholder("Select Part Number");
        partnumberText.attachChange(function() {
            var selectedPartNumber = partnumberText.getValue();
            var selectedreceivingBatch = receivingBatchIdCombo.getValue();
            var tempArray = [];
            tempArray = selectedPartNumber.split("__");
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "MaterialMaster";
            oAttributeMapData.Condition = [{
                ColumnName: "BatchNumber",
                Value: selectedreceivingBatch
            }, {
                ColumnName: "PartNumber",
                Value: tempArray[0]
            }, {
                ColumnName: "PartRevision",
                Value: tempArray[1]
            }];
            oAttributeMapData.Projection = {
                ReceivedQuantity: true,
                PartMasterKey: true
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
                    receivedquantityText.setValue(data[0].ReceivedQuantity);
                    partmasterKey = data[0].PartMasterKey;
                    console.log("Part Key==>", partmasterKey);
                    testResultChange();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        });
        receivedsizeLabel = new sap.ui.commons.Label({
            text: "Received Quantity:"
        });
        receivedquantityText = new sap.ui.commons.TextField({
            editable: false,
        });
        samplingPlanLabel = new sap.ui.commons.Label({
            text: "Sampling Plan:",
            required : true
        });
        samplingPlanCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8,
            editable: true,
            change: function(oEvent) {
                console.log("Inside");
                var selectedSamplingPlan = samplingPlanCombo.getValue();
                console.log(selectedSamplingPlan);
                var singleSamplingPlanModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "SamplingPlan";
                oAttributeMapData.Condition = [{
                    ColumnName: "SamplingPlanName",
                    Value: selectedSamplingPlan
                }];
                oAttributeMapData.Projection = {
                    EquipmentName: {
                        EquipmentName: true
                    },
                    SamplingStage: true,
                    RecommendedSamplingSize: true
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
                            singleSamplingPlanModel.setData({
                                samplingplanValues: data[0]
                            });
                            console.log('singleSamplingPlanModel-' + singleSamplingPlanModel.getJSON());
                            sap.ui.getCore().setModel(singleSamplingPlanModel, "singleSamplingPlanModel");
                            equipmentNameText.bindValue("singleSamplingPlanModel>/samplingplanValues/EquipmentName/EquipmentName");
                            samplingSizeText.bindValue("singleSamplingPlanModel>/samplingplanValues/RecommendedSamplingSize");
                            samplingStageText.bindValue("singleSamplingPlanModel>/samplingplanValues/SamplingStage");
                        } else {
                            equipmentNameText.setValue("");
                            samplingSizeText.setValue("");
                            samplingStageText.setValue("");
                        }
                    }
                });
            }
        });
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "SamplingPlan";
        oAttributeMapData.Projection = {
            SamplingPlanName: true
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
                    samplingPlanCombo.addItem(new sap.ui.core.ListItem({
                        text: "Select"
                    }));
                    for (var i = 0; i < data.length; i++) {
                        samplingPlanCombo.addItem(new sap.ui.core.ListItem({
                            text: data[i].SamplingPlanName
                        }));
                    }
                    try {
                        samplingPlanCombo.fireChange();
                    } catch (e) {}
                }
            }
        });
        equipmentNameLabel = new sap.ui.commons.Label({
            text: "Testing Eqipment:"
        });
        equipmentNameText = new sap.ui.commons.TextField({
            editable: false,
            change: function() {
                equipmentNameflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Part Number", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Part Number", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    equipmentNameflag = true;
                }
            }
        });
        samplingSizeLabel = new sap.ui.commons.Label({
            text: "Sampling Quantity:"
        });
        samplingSizeText = new sap.ui.commons.TextField({
            editable: false
        });
        samplingStageLabel = new sap.ui.commons.Label({
            text: "Sampling Stage:"
        });
        samplingStageText = new sap.ui.commons.TextField({
            editable: false
        });
        approveQuantityLabel = new sap.ui.commons.Label({
            text: "Approved Quantity:",
            required : true
        });
        approveQuantityText = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                approvedQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    approvedQtyFlag = true;
                }
            }
        });
        testResultLabel = new sap.ui.commons.Label({
            text: "Test Result:",
            required : true
        });
        testResultCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 2,
        });
        testResultCombo.setPlaceholder("Select Test Result");

        function testResultChange() {
            testResultCombo.removeAllItems();
            for (var index = 0; index < testResult_Category.length; index++) testResultCombo.addItem(new sap.ui.core.ListItem({
                text: testResult_Category[index]
            }));
            approveQuantityLabel.setText("Approved Quantity:");
            approveQuantityFlag = false;
            submitButton.setText("Approve Material");
            retestDateLabel.setText("ReTest Date :");
            retestDateText.setEnabled(true);
            approveQuantityText.setEnabled(true);
            approveQuantityText.setValue('');
        }
        testResultCombo.attachChange(function() {
            if (testResultCombo.getValue() === "APPROVED") {
                approveQuantityLabel.setText("Approved Quantity:");
                approveQuantityFlag = false;
                submitButton.setText("Approve Material");
                retestDateLabel.setText("ReTest Date :");
                retestDateText.setEnabled(true);
                approveQuantityText.setEnabled(true);
                approveQuantityText.setValue('');
            } else {
                approveQuantityLabel.setText("Rejected Quantity:");
                approveQuantityFlag = true;
                submitButton.setText("Rejected Material");
                retestDateLabel.setText("Rejected date :");
                retestDateText.setEnabled(false);
                approveQuantityText.setValue(parseFloat(receivedquantityText.getValue()));
                approveQuantityText.setEnabled(true);
            }
        });
        retestDateLabel = new sap.ui.commons.Label({
            text: "ReTest Date:"
        });
        var retestDateValidation = new Date();
        retestDateValidation.setDate(retestDateValidation.getDate());
        retestDateText = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dataValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                }, {
                    minimum: retestDateValidation
                })
            }
        }).setTooltip("Select Recieved Date");
        retestDateText.attachChange(function(oEvent) {
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ReTest Date", "Please select correct Date !");
               
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
            }
        });
        var submitButton = new sap.ui.commons.Button({
            text: "Approve Material",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: submitMaterial
        });

        function verifyAttibuteField() {
            var receivedQty = parseFloat(receivedquantityText.getValue());
            var approvedQty = parseFloat(approveQuantityText.getValue());
            var Time1        = new Date();
            var Day		=	Time1.getDate();
            var Monty	=	Time1.getMonth()+1;
            if(Monty <=9) {
            	Monty = "0"+Monty
            }
            if(Day <=9)
            {
            	Day = "0"+Day
            }
            var Year	=	Time1.getFullYear()
            var Date1	=   Year+"-"+Monty+"-"+Day
            var Todaydate = new Date(Date1).getTime();
            if (receivingBatchIdCombo.getValue() == "Select") {
                mbox("ERROR", "Receiving Batch", "Please Select The Receiving Batch");
                return false;
            }
            if (samplingPlanCombo.getValue() == "Select") {
                mbox("ERROR", "Sampling Plan", "Please Select The Sampling Plan");
                return false;
            }
            if (approveQuantityText.getValue().trim() == '') {
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!approvedQtyFlag) {
                mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                return false;
            }
            if (approvedQty > receivedQty) {
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Approved Quantity ", "Less than or equal Received Quantity");
                return false;
            } else if (approveQuantityText.getValue().trim() == 0) {
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Approved Quantity ", "Approved Quantity should not be zero!");
                return false;
            }
            if (retestDateText.getValue().trim() == '') {
                retestDateText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ReTest Date.", "Please Select ReTest Date!");
                return false;
            }
            else if(new Date(retestDateText.getValue()).getTime() < Todaydate) {
            	retestDateText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ReTest Date.", "Please Select Valid Date!");
                return false;
            }
            var approvedLengthCheck = [];
            approvedLengthCheck = approveQuantityText.getValue().split(".");
            if (approvedLengthCheck[0].length > 7) {
                mbox("ERROR", "Approved Quantity ", "Please Enter the limited length eg:1234567.123 !");
                return false;
            }
            if (approvedLengthCheck[1] != undefined) {
                if (approvedLengthCheck[1].length > 3) {
                    mbox("ERROR", "Approved Quantity ", "Please Enter the limited length eg:1234567.123 !");
                    return false;
                }
            }
            return true;
        }

        function submitMaterial() {
            var createJSONData = {};
            var data = {};
            if (verifyAttibuteField()) {
                var rejectedQtyCheck = (parseFloat(receivedquantityText.getValue())) - (parseFloat(approveQuantityText.getValue()));
                data.RejectedQtyCheck = rejectedQtyCheck;
                data.RejectedQuantity = parseFloat(approveQuantityText.getValue());
                data.SampledQuantity = parseFloat(samplingSizeText.getValue());
                data.ApprovedQuantity = parseFloat(approveQuantityText.getValue());
                data.ReSampleDate = new Date(retestDateText.getValue());
                data.ApprovedBy = sessionUserId;
                data.QCStatus = testResultCombo.getValue();
                createJSONData.EntityName = "MaterialMaster";
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    PartMasterKey: partmasterKey
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/MaterialMasterUpdate.xsjs",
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
                        loadMaterialMaster();
                        ServerResponse.setText(JSON.stringify(response));
                        loadBatchNumbers();
                        Clear();
                        //retestDateText.unbindValue();
                    }
                });
            }
        }

        function loadMaterialMaster() {
            var viewData = {};
            viewData.TimeZone = [{
                ColumnName: "RecievedDate"
            }, {
                ColumnName: "ManufacturedDate"
            }, {
                ColumnName: "ExpiryDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.EntityName = "MaterialMaster";
            viewData.Condition = [{
                ColumnName: "QCStatus",
                Value: "OPEN"
            }];
           viewData.OrderBy = [{
                ColumnName: "RecievedDate",
                Desc: true
            }];
            viewData.Limit = 500;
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
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    var materialUserModel = new sap.ui.model.json.JSONModel();
                    materialUserModel.setData({
                        rows: datavalue,
                        materialCols: materialCols
                    });
                    materialMasterDataTable.setModel(materialUserModel);
                    materialMasterDataTable.bindAggregation("columns", "/materialCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    materialMasterDataTable.bindRows("/rows");
                }
            });
        }
        loadBatchNumbers();

        function Clear() {
            receivedquantityText.setValue("");
            partnumberText.removeAllItems();
            samplingPlanCombo.setValue("");
            equipmentNameText.setValue("");
            samplingSizeText.setValue("");
            samplingStageText.setValue("");
            testResultCombo.removeAllItems();
            approveQuantityText.setValue("");
       
            retestDateText.setValueState(sap.ui.core.ValueState.None);
        }
        layout.createRow(receivingBatchLabel, receivingBatchIdCombo);
        layout.createRow(partNumberLabel, partnumberText, receivedsizeLabel, receivedquantityText);
        layout.createRow(samplingPlanLabel, samplingPlanCombo);
        layout.createRow(equipmentNameLabel, equipmentNameText, samplingSizeLabel, samplingSizeText, samplingStageLabel, samplingStageText);
        layout.createRow(testResultLabel, testResultCombo, retestDateLabel, retestDateText, approveQuantityLabel, approveQuantityText);
        var emptyLabel = new sap.ui.commons.Label({
            text: ""
        });
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(7);
        serverResponseMLC.addContent(ServerResponse);
        layout.createRow(emptyLabel, submitButton);
        layout.createRow(serverResponseMLC);
        var panel = new sap.ui.commons.Panel();
        panel.setTitle(new sap.ui.core.Title({
            text: "Material Master Records"
        }));
        panel.removeAllContent();
        panel.addContent(materialMasterDataTable);
        serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT.setColSpan(7);
        serverResponseDT.addContent(panel);
        layout.createRow(serverResponseDT);
        return layout;
    }
});