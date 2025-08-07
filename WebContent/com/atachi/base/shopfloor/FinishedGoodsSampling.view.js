/*ValidationRegex = {
   // ATA_208_INTEGER_FLOAT: /^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/, 
	  ATA_216_FLOAT: /^\d+\.\d{0,3}$/,
	  ATA_209_INTEGER:/[0-9]/,
	  ATA_214_INTEGER:/^[0-9]+$/,
};*/
sap.ui.jsview("com.atachi.base.shopfloor.FinishedGoodsSampling", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.FinishedGoodsSampling";
    },
    createContent: function(oController) {
        var materialCols = {
            "cols": [{
                "ColumnName": "Batch Number",
                "BindingAttribute": "BatchNumber"
            }, {
                "ColumnName": "Customer OrderNumber",
                "BindingAttribute": "CustomerOrderNumber"
            }, {
                "ColumnName": "Customer Name",
                "BindingAttribute": "CustomerName"
            }, {
                "ColumnName": "Product Name",
                "BindingAttribute": "ProductName"
            }, {
                "ColumnName": "Quantity",
                "BindingAttribute": "Quantity"
            }, {
                "ColumnName": "Price",
                "BindingAttribute": "Price"
            }, {
                "ColumnName": "Delivery Date",
                "BindingAttribute": "DeliveryDate"
            }, {
                "ColumnName": "Shipping Remarks",
                "BindingAttribute": "ShippingRemarks"
            }, {
                "ColumnName": "Shipping Information",
                "BindingAttribute": "ShippingInstruction"
            }, {
                "ColumnName": "CreatedBy",
                "BindingAttribute": "CreatedBy"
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
            widths: ['120px', '180px', '140px', '180px', '120px', '180px', '120px']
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
        var productNameLabel = null;
        var productNameText = null;
        var productQuantityLabel = null;
        var productquantityText = null;
        var finishedGoodKey = null;
        var materialMasterDataTable = new sap.ui.table.DataTable({
            // width: "50%",
            visibleRowCount: 9,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        materialMasterDataTable.setWidth("1500px");
        loadMaterialMaster();
        productNameText = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        productNameText.setPlaceholder("Select Order Number");
        productNameText.attachChange(function() {
            if (productNameText.getValue() == "Select") {
            	ServerResponse.setText("");
                Clear();
            } else {
                receivingBatchIdCombo.removeAllItems();
                ServerResponse.setText("");
                samplingPlanCombo.setValue("");
                var selectedproductName = productNameText.getValue();
                console.log(selectedproductName);
                if (selectedproductName != '') {
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "FinishedGoodStore";
                    oAttributeMapData.Condition = [{
                        ColumnName: "ProductName",
                        Value: selectedproductName
                    }, {
                        ColumnName: "ProductStatus",
                        Value: 'OPEN'
                    }];
                    oAttributeMapData.Projection = {
                        BatchNumber: true
                    };
                    oAttributeMapData.schemaName = schemaPackName;
                    oAttributeMapData.cdsName    = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(oAttributeMapData),
                        dataType: "json",
                        success: function(data) {
                            if (data != "") {
                                for (var i = 0; i < data.length; i++) {
                                    receivingBatchIdCombo.addItem(new sap.ui.core.ListItem({
                                        text: data[i].BatchNumber
                                    }));
                                }
                                try {
                                    receivingBatchIdCombo.fireChange();
                                } catch (e) {}
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) 
                            	ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    productNameText.setValueState(sap.ui.core.ValueState.Success);
                } else {
                    //productNameText.setValueState(sap.ui.core.ValueState.Error);
                    ServerResponse.setText("Please select Product Name!");
                }
            }
        });
        productNameText.attachChange(function() {
            if (samplingPlanCombo.getValue() == "Select") {
                equipmentNameText.setValue("");
                samplingSizeText.setValue("");
                samplingStageText.setValue("");
            }
        });
        receivingBatchLabel = new sap.ui.commons.Label({
            text: "Batch Number:"
        });
        receivingBatchIdCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        receivingBatchIdCombo.setPlaceholder("Select Batch Number");
        receivingBatchIdCombo.attachChange(function() {
            var selectedreceivingBatch = receivingBatchIdCombo.getValue();
            if (selectedreceivingBatch != '') {
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "FinishedGoodStore";
                oAttributeMapData.Condition = [{
                    ColumnName: "BatchNumber",
                    Value: selectedreceivingBatch
                }];
                oAttributeMapData.Projection = {
                    FinishedGoodKey: true,
                    Quantity: true
                };
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName    = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    success: function(data) {
                        productquantityText.setValue(data[0].Quantity);
                        finishedGoodKey = data[0].FinishedGoodKey;
                        console.log("Product Key==>", finishedGoodKey);
                        testResultChange();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                receivingBatchIdCombo.setValueState(sap.ui.core.ValueState.None);
            } else {
                ServerResponse.setText("please Select Batch Number!!!");
                receivingBatchIdCombo.setValueState(sap.ui.core.ValueState.Error);
            }
        });

        function loadProductName() {
            receivingBatchIdCombo.removeAllItems();
            var viewData = {};
            viewData.EntityName = "FinishedGoodStore";
            viewData.Condition = [{
                ColumnName: "ProductStatus",
                Value: 'OPEN'
            }];
            viewData.Projection = {
                ProductName: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryDistinctService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(datavalue) {
                    console.log("datavalue", datavalue);
                    productNameText.addItem(new sap.ui.core.ListItem({
                        text: "Select"
                    }));
                    for (var k = 0; k < datavalue.length; k++) {
                        productNameText.addItem(new sap.ui.core.ListItem({
                            text: datavalue[k].ProductName
                        }));
                    }
                    try {
                        productNameText.fireChange();
                    } catch (e) {}
                }
            });
        }
        productQuantityLabel = new sap.ui.commons.Label({
            text: "Product Quantity:"
        });
        productquantityText = new sap.ui.commons.TextField({
            editable: false,
        });
        productNameLabel = new sap.ui.commons.Label({
            text: "Product Name:",
            required : true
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
                if (selectedSamplingPlan != '') {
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
                    oAttributeMapData.cdsName    = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(oAttributeMapData),
                        dataType: "json",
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
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) 
                            	ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    ServerResponse.setText("");
                    samplingPlanCombo.setValueState(sap.ui.core.ValueState.Success);
                } else {
                    ServerResponse.setText("please Select SamplingPlan Name!!!");
                    samplingPlanCombo.setValueState(sap.ui.core.ValueState.Error);
                }
            }
        });
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "SamplingPlan";
        oAttributeMapData.Condition = [{
            ColumnName: "SamplingStage",
            Value: "POSTPRODUCTION"
        }];
        oAttributeMapData.Projection = {
            SamplingPlanName: true
        };
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData),
            dataType: "json",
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
                    ServerResponse.setText("");
                    samplingPlanCombo.setValueState(sap.ui.core.ValueState.None);
                } else {
                    ServerResponse.setText("please Select SamplingPlan Name!!!");
                    samplingPlanCombo.setValueState(sap.ui.core.ValueState.Error);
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
                if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                	mbox("ERROR", "Part Number", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") 
                	mbox("ERROR", "Part Number", ValidationMessages.ATA_0016_EMPTY);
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
                if (currentValue.trim() == "") 
                	mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!this.getValue().match(ValidationRegex.ATA_214_INTEGER))  {
                	mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_009_NUMERIC);
                }
                else if (this.getValue().length > ValidationLimits.ATA_173_QTY_MAX_LENGTH)  {
                	mbox("ERROR", "Approved Quantity",ValidationMessages.ATA_0097_QTY_LENGTH_MAX_ERROR);
                }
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

        function testResultChange() {
            for (var index = 0; index < testResult_Category.length; index++) 
            	testResultCombo.addItem(new sap.ui.core.ListItem({
                text: testResult_Category[index]
            }));
            testResultCombo.setPlaceholder("Select Test Result");
            approveQuantityLabel.setText("Approved Quantity:");
            submitButton.setText("Approve Product");
            approveQuantityText.setValue('');
            approveQuantityText.setEnabled(true);
        }
        testResultCombo.attachChange(function() {
            if (testResultCombo.getValue() === "APPROVED") {
                approveQuantityLabel.setText("Approved Quantity:");
                submitButton.setText("Approve Product");
                approveQuantityText.setValue('');
                approveQuantityText.setEnabled(true);
            } else {
                approveQuantityLabel.setText("Rejected Quantity:");
                submitButton.setText("Reject Product");
                approveQuantityText.setValue(parseFloat(productquantityText.getValue()));
                approveQuantityText.setEnabled(false);
            }
        });
        var submitButton = new sap.ui.commons.Button({
            text: "Approve Product",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: submitMaterial
        });

        function verifyAttibuteField() {
            var productQuantityCheck = parseFloat(productquantityText.getValue());
            var approvedQuantityCheck = parseFloat(approveQuantityText.getValue());
            console.log("Quantity Check==>", productQuantityCheck, ">=", approvedQuantityCheck)
            if (productNameText.getValue() == "Select") {
                mbox("ERROR", "Product Name", "Please Select The Product Name");
                productNameText.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            if (samplingPlanCombo.getValue() == "Select") {
                mbox("ERROR", "Sampling Plan", "Please Select The Sampling Plan");
                samplingPlanCombo.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            if (approveQuantityText.getValue().trim() == '' || approveQuantityText.getValue() == 0) {
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Approved Quantity", "This field must not be empty or zero");
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error)
                return false;
            }
            else if (approveQuantityText.getValue().length > ValidationLimits.ATA_173_QTY_MAX_LENGTH)  {
            	mbox("ERROR", "Approved Quantity",ValidationMessages.ATA_0097_QTY_LENGTH_MAX_ERROR);
            } else if (!approvedQtyFlag) {
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Approved Quantity", ValidationMessages.ATA_009_NUMERIC);
                return false;
            }
            if (approvedQuantityCheck > productQuantityCheck) {
                approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Approved Quantity ", "Less than Or Equal to Product Quantity");
                return false;
            }
            approveQuantityText.setValueState(sap.ui.core.ValueState.Success);
            return true;
        }

        function submitMaterial() {
            var createJSONData = {};
            var data = {};
            if (verifyAttibuteField()) {
                var productQtyCheck = parseFloat(productquantityText.getValue());
                var approvedQtyCheck = parseFloat(approveQuantityText.getValue());
                var rejectedQtyCheck = productQtyCheck - approvedQtyCheck;
                data.RejectedQtyCheck = rejectedQtyCheck;
                data.RejectedQuantity = parseFloat(approveQuantityText.getValue());
                data.SampledQuantity = parseFloat(samplingSizeText.getValue());
                data.ApprovedQuantity = parseFloat(approveQuantityText.getValue());
                data.TotalQuantity = parseFloat(approveQuantityText.getValue());
                data.ApprovedBy = sessionUserId;
                data.ProductStatus = testResultCombo.getValue();
                createJSONData.EntityName = "FinishedGoodStore";
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    FinishedGoodKey: finishedGoodKey
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/FinishedGoodsSamplingUpdate.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    success: function(response) {
                        console.log("Result==>", response);
                        loadMaterialMaster();
                        ServerResponse.setText(JSON.stringify(response));
                        receivingBatchIdCombo.removeAllItems();
                        productNameText.removeAllItems();
                        loadProductName();
                        Clear();
                    }
                });
            }
        }

        function loadMaterialMaster() {
            var viewData = {};
            viewData.TimeZone = [{
                ColumnName: "DeliveryDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.EntityName = "FinishedGoodStore";
            viewData.Condition = [{
                ColumnName: "ProductStatus",
                Value: "OPEN" 
            }];
            viewData.OrderBy = [{
                ColumnName: "FinishedGoodKey",
                Desc: true
            }];
            viewData.Limit = 500;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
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
        loadProductName();

        function Clear() {
            receivingBatchIdCombo.removeAllItems();
            productquantityText.setValue("");
            testResultCombo.removeAllItems();
            approveQuantityText.setValue("");
            samplingPlanCombo.setValue("");
            equipmentNameText.setValue("");
            samplingSizeText.setValue("");
            samplingStageText.setValue("");
        }
        layout.createRow(productNameLabel, productNameText, receivingBatchLabel, receivingBatchIdCombo, productQuantityLabel, productquantityText);
        layout.createRow(samplingPlanLabel, samplingPlanCombo);
        layout.createRow(equipmentNameLabel, equipmentNameText, samplingSizeLabel, samplingSizeText, samplingStageLabel, samplingStageText);
        layout.createRow(testResultLabel, testResultCombo, approveQuantityLabel, approveQuantityText);
        /* layout.createRow(processMaterialButton); */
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
            text: "Finished Goods Sampling"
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