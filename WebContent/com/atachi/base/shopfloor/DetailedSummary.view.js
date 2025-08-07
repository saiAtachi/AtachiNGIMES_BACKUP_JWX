sap.ui.jsview("com.atachi.base.shopfloor.DetailedSummary", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.DetailedSummary";
    },
    createContent: function(oController) {
        var materialCols = {
            "cols": [{
                "ColumnName": "PO Number",
                "BindingAttribute": "PONumber"
            }, {
                "ColumnName": "Receiving Batch Number",
                "BindingAttribute": "BatchNumber"
            }, {
                "ColumnName": "Part Name",
                "BindingAttribute": "PartNumber"
            }, {
                "ColumnName": "QCStatus",
                "BindingAttribute": "QCStatus"
            }, {
                "ColumnName": "UOM",
                "BindingAttribute": "UOM"
            }, {
                "ColumnName": "Actual Quantity",
                "BindingAttribute": "ActualQuantity"
            }, {
                "ColumnName": "ReceivedQuantity",
                "BindingAttribute": "ReceivedQuantity"
            }, {
                "ColumnName": "ApprovedQuantity",
                "BindingAttribute": "ApprovedQuantity"
            }, {
                "ColumnName": "RejectedQuantity",
                "BindingAttribute": "RejectedQuantity"
            }, {
                "ColumnName": "ConsumedQuantity",
                "BindingAttribute": "ConsumedQuantity"
            }, {
                "ColumnName": "Total Quantity",
                "BindingAttribute": "TotalQuantity"
            }, {
                "ColumnName": "LossQuantity",
                "BindingAttribute": "LossQuantity"
            }, {
                "ColumnName": "LossReason",
                "BindingAttribute": "LossReason"
            }, {
                "ColumnName": "Comment",
                "BindingAttribute": "Comment"
            }, {
                "ColumnName": "Supplier Name",
                "BindingAttribute": "SupplierName"
            }, {
                "ColumnName": "Transporter Name",
                "BindingAttribute": "TransporterName"
            }, {
                "ColumnName": "Manufacturer Name",
                "BindingAttribute": "ManufacturerName"
            }, {
                "ColumnName": "Manufactured Date",
                "BindingAttribute": "ManufacturedDate"
            }, {
                "ColumnName": "Recieved Date",
                "BindingAttribute": "RecievedDate"
            }, {
                "ColumnName": "Expiry Date",
                "BindingAttribute": "ExpiryDate"
            }]
        };
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            widths: ['120px', '210px', '120px', '210px', '140px', '190px']
        });
        var lossQtyFlag = false;
        var receivingQtyFlag = false;
        var batchNumberflag = false;
        var poNumberFlag = false;
        var actualQtyFlag = false;
        var wipPrint = null;
        var materialMasterDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        materialMasterDataTable.setWidth("2000px");
        var partNumberLabel = new sap.ui.commons.Label({
            text: "Part Name:"
        });
        var partIdCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
      
        var searchButton = new sap.ui.commons.Button({
            text: "Search",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                loadMaterialMaster();
                DataRefresh();
            }
        });
        partIdCombo.attachChange(function() {
            var partId = partIdCombo.getValue();
            if (partId.trim() == "Select") {
                loadRefresh();
            }
        });

        function DataRefresh() {
            var partId = partIdCombo.getValue();
            if (partId.trim() == "Select") {
                loadRefresh();
                mbox("INFORMATION", "Part Name", "Please Select The Part Name");
                return false;
            }
        }
        var refreshButton = new sap.ui.commons.Button({
            text: "Refresh",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                loadRefresh();
            }
        });
        var uomLabel = new sap.ui.commons.Label({
            text: "UOM:"
        });
        var uomcombo = new sap.ui.commons.TextField({
            editable: false
        });
        var receivingQtyLabel = new sap.ui.commons.Label({
            text: "Receiving Quantity:"
        });
        var receivingQtytxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                receivingQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") 
                	mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
                	mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    receivingQtyFlag = true;
                }
            }
        });
        var actualQtyLabel = new sap.ui.commons.Label({
            text: "Actual Quantity:"
        });
        var actualQtytxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                actualQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "")
                	mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT))
                	mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    actualQtyFlag = true;
                }
            }
        });
        var lossQtyLabel = new sap.ui.commons.Label({
            text: "Loss Quantity:"
        });
        var lossQtytxt = new sap.ui.commons.TextField({
            editable: false,
            change: function() {
                lossQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (parseFloat(currentValue) > parseFloat(receivingQtytxt.getValue())) mbox("ERROR", "Loss Quantity", "Loss Quantity Must Be Less Than Receiving Quantity");
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    lossQtyFlag = true;
                }
            }
        });
        var lossDefectsLabel = new sap.ui.commons.Label({
            text: "Loss Reason:"
        });
        var lossDefectscombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        lossDefectscombo.setEditable(true);
        lossDefectscombo.setTooltip("Select Loss Reason");
        lossDefectscombo.attachChange(function() {
            var selectedReasonCode = lossDefectscombo.getValue();
            if (selectedReasonCode == "NA") {
                lossQtytxt.setEnabled(false);
                lossQtytxt.setValue("");
                lossReasontxt.setValue("");
                lossReasontxt.setEditable(false);
            } else {
                var lossValue = parseFloat(actualQtytxt.getValue()) - parseFloat(receivingQtytxt.getValue());
                lossQtytxt.setValue(lossValue);
                lossReasontxt.setEditable(true);
            }
        });
        var lossReasonLabel = new sap.ui.commons.Label({
            text: "Comment"
        });
        var lossReasontxt = new sap.ui.commons.TextArea({
            editable: false
        });
        var supplierNameLabel = new sap.ui.commons.Label({
            text: "Supplier Name:"
        });
        var supplierCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        // Loading Suppliers
        var oAttributeMapData_Supplier = {};
        oAttributeMapData_Supplier.EntityName = "Supplier";
        oAttributeMapData_Supplier.Condition = {};
        oAttributeMapData_Supplier.Projection = {
            SupplierName: true,
            AddressType: true
        };
        oAttributeMapData_Supplier.schemaName = schemaPackName;
        oAttributeMapData_Supplier.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_Supplier),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                for (var i = 0; i < data.length; i++) {
                    supplierCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].SupplierName + "__" + data[i].AddressType
                    }));
                }
                supplierCombo.setValue("");
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1)
                	ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        var poNumberLabel = new sap.ui.commons.Label({
            text: "PO Number:"
        });
        var poNumbertxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                poNumberFlag = false;
                var currentValue = this.getValue().trim();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue == '') mbox("ERROR", "PO Number", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    poNumberFlag = true;
                }
            }
        });
        var transporterNameLabel = new sap.ui.commons.Label({
            text: "Transporter Name:"
        });
        var transporterCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        // Loading Suppliers
        var oAttributeMapData_Transporter = {};
        oAttributeMapData_Transporter.EntityName = "Transporter";
        oAttributeMapData_Transporter.Condition = {};
        oAttributeMapData_Transporter.Projection = {
            TransporterName: true,
            AddressType: true
        };
        oAttributeMapData_Transporter.schemaName = schemaPackName;
        oAttributeMapData_Transporter.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_Transporter),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                for (var i = 0; i < data.length; i++) {
                    transporterCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].TransporterName + "__" + data[i].AddressType
                    }));
                }
                transporterCombo.setValue("");
            }
        });
        var batchNumberLabel = new sap.ui.commons.Label({
            text: "Receiving Batch Number:"
        });
        var batchNumbertxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                batchNumberflag = false;
                var currentValue = this.getValue().trim();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue == "") mbox("ERROR", "Receiving Batch Number", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    batchNumberflag = true;
                }
            }
        });
        var manufacturerNameLabel = new sap.ui.commons.Label({
            text: "Manufacturer Name:"
        });
        var manufacturerCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        
        // Loading Suppliers
        var oAttributeMapData_Manufacturer = {};
        oAttributeMapData_Manufacturer.EntityName = "Manufacturer";
        oAttributeMapData_Manufacturer.Condition = {};
        oAttributeMapData_Manufacturer.Projection = {
            ManufacturerName: true,
            AddressType: true
        };
        oAttributeMapData_Manufacturer.schemaName = schemaPackName;
        oAttributeMapData_Manufacturer.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(oAttributeMapData_Manufacturer),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                for (var i = 0; i < data.length; i++) {
                    manufacturerCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].ManufacturerName + "__" + data[i].AddressType
                    }));
                }
                manufacturerCombo.setValue("");
            }
        });
        // this variable is use to create Label for Date
        recievedDateLabel = new sap.ui.commons.Label({
            text: "Received Date:",
            labelFor: "receivedDatePicker"
        });
        // this variable is use to select part created Date.
        recievedDatePicker = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValueReceived",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                })
            }
        }).setTooltip("Select Recieved Date");
        recievedDatePicker.attachChange(function(oEvent) {
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Received Date", "Please select correct Date !");
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
            }
        });
        var data = {
            dateValueManufactured: new Date(),
            dateValueExpiry: new Date(),
            dateValueReceived: new Date()
        };
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        
        // Manufactured date.
        manufacturedDateLabel = new sap.ui.commons.Label({
            text: "Manufactured Date:",
            labelFor: "manufacturedDatePicker"
        });
        var manufactDateValidation = new Date();
        manufactDateValidation.setDate(manufactDateValidation.getDate());
        manufacturedDatePicker = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValueManufactured",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                }, {
                    maximum: manufactDateValidation
                })
            }
        }).setTooltip("Select Manufactured Date");
        manufacturedDatePicker.attachChange(function(oEvent) {
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Manufactured Date", "Please select correct Date !");
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
            }
        });
        // Expiration date.
        var expiryDateValidation = new Date();
        expiryDateValidation.setDate(expiryDateValidation.getDate());
        expiryDateLabel = new sap.ui.commons.Label({
            text: "Expiry Date:",
            labelFor: "expiryDatePicker"
        });
        // this variable is use to select part created Date.
        expiryDatePicker = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValueExpiry",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                }, {
                    minimum: expiryDateValidation
                })
            }
        }).setTooltip("Select Expiry Date");
        expiryDatePicker.attachChange(function(oEvent) {
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Expiry Date", "Please select correct Date !");
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
            }
        });
        var processMaterialButton = new sap.ui.commons.Button({
            text: "Receive Material",
            press: processMaterial
        });
        var authorizeMaterialButton = new sap.ui.commons.Button({
            text: "Authorize Material",
            press: authorizeMaterial
        });
     
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        
        // Loading Parts
        var oAttributeMapData_part = {};
        oAttributeMapData_part.EntityName = "Part";
        oAttributeMapData_part.Condition = [{
            ColumnName: "PartType",
            Value: "COMPONENT",
            ConType: "or"
        }, {
            ColumnName: "PartType",
            Value: "SEMI-FINISHED",
            ConType: "or"
        }, {
            ColumnName: "PartType",
            Value: "RAW MATERIAL",
            ConType: "or"
        }];
        oAttributeMapData_part.Projection = {
            PartName: true,
            PartRevision: true
        };
        oAttributeMapData_part.schemaName = schemaPackName;
        oAttributeMapData_part.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                partIdCombo.addItem(new sap.ui.core.ListItem({
                    text: "Select"
                }));
                for (var i = 0; i < data.length; i++) {
                    partIdCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].PartName + "__" + data[i].PartRevision
                    }));
                }
                try {
                    partIdCombo.fireChange();
                } catch (e) {}
            }
        });
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "ReasonCodes";
        oAttributeMapData.Projection = {
            ReasonCodesName: true,
            Category: true
        };
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                lossDefectscombo.addItem(new sap.ui.core.ListItem({
                    text: "NA"
                }));
                for (var i = 0; i < data.length; i++) {
                    console.log(data[i].Category);
                    if (data[i].Category == "MATERIAL RECEIVING") {
                        lossDefectscombo.addItem(new sap.ui.core.ListItem({
                            text: data[i].ReasonCodesName
                        }));
                    }
                }
                try {
                    lossDefectscombo.fireChange();
                } catch (e) {}
            }
        });

        function processMaterial() {
            var createJSONData = {};
            var data = {};
            ServerResponse.setText("");
            if (verifyInputField()) {
                var partid = partIdCombo.getValue().split("__");
                data.PartNumber = partid[0];
                data.PartRevision = partid[1];
                data.UOM = uomcombo.getValue();
                data.ReceivedQuantity = parseFloat(receivingQtytxt.getValue());
                if (lossDefectscombo.getValue() != "NA") {
                    data.LossQuantity = parseFloat(lossQtytxt.getValue());
                    data.LossReason = lossDefectscombo.getValue();
                    data.Comment = lossReasontxt.getValue();
                }
                data.SupplierName = supplierCombo.getValue();
                data.PONumber = poNumbertxt.getValue();
                data.TransporterName = transporterCombo.getValue();
                data.BatchNumber = batchNumbertxt.getValue();
                data.ManufacturerName = manufacturerCombo.getValue();
                data.QCStatus = "OPEN";
                data.ProcessedBy = sessionUserId;
                data.RecievedDate = new Date(recievedDatePicker.getValue());
                data.ManufacturedDate = new Date(manufacturedDatePicker.getValue());
                data.ExpiryDate = new Date(expiryDatePicker.getValue());
                data.ActualQuantity = parseFloat(actualQtytxt.getValue());
                createJSONData.JSONEntityData = data;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/MaterialMaster.xsjs",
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
                        ServerResponse.setText(JSON.stringify(response));
                        loadMaterialMaster();
                    }
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        var eSignResponseTV = new sap.ui.commons.TextView();
        var eSigDialog = new sap.ui.commons.Dialog();
        eSigDialog.setKeepInWindow(true);
        eSigDialog.setWidth("500px");
        eSigDialog.setHeight("200px");
        eSigDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        eSigDialog.setDefaultButton(buttonClose);
        var eSignUserLabel = new sap.ui.commons.Label({
            text: "User ID :",
            labelFor: "eSignUserTF"
        });
        eSignUserTF = new sap.ui.commons.TextField();
        var eSignPasswordLabel = new sap.ui.commons.Label({
            text: "Password :",
            labelFor: "eSignPasswordTF"
        });
        var eSignPasswordTF = new sap.ui.commons.PasswordField({
            change: function() {
                eSignButton.focus();
            }
        });
        var eSignButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Sign In"
        });
        // creating layout for dialog box.
        var rememberCheckBox = new sap.ui.commons.CheckBox({
            checked: false,
            text: "Remember Me"
        });
        // creating layout for dialog box.
        var eSigDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '470px',
            columns: 3,
            widths: ['150px', '160px', '160px']
        });
        eSigDialog.addContent(eSigDialogLayout);
        eSigDialogLayout.removeAllRows();
        eSignUserTF.setValue("");
        eSignPasswordTF.setValue("");
        eSignResponseTV.setText("");
        eSigDialog.setTitle("Electronic Signature Required");
        eSigDialogLayout.createRow(eSignUserLabel, eSignUserTF);
        eSigDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
        eSigDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton, rememberCheckBox);
        var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
        eSigDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));

        function authorizeMaterial() {
            if (!rememberCheckBox.getChecked()) {
                eSignUserTF.setValue("");
                eSignPasswordTF.setValue("");
            }
            eSignResponseTV.setText("");
            eSigDialog.open();
        }
        var partMasterKey = null;
        eSignButton.attachPress(function() {
            var eSignData = {};
            var userid = eSignUserTF.getValue();
            var password = eSignPasswordTF.getValue();
            if (userid == '') {
                eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
            } else {
                if (password == '') {
                    eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                } else {
                    eSignData.UserId = userid;
                    eSignData.Password = password;
                    eSignData.ESign = true;
                    eSignData.schemaName = schemaPackName;
                    eSignData.cdsName    = cdsName;
                    
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/login/loginService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(eSignData),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            console.log("Esign Respose: ", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                console.log("Soming went wrong...Check with Administrator");
                            } else {
                                if (response === "loginSuccess") {
                                    eSignResponseTV.setText("Esign Respose1: " + response);
                                    var createJSONData = {};
                                    var data = {};
                                    if (partMasterKey != null) {
                                        data.PartMasterKey = partMasterKey;
                                        data.ESigUserId = userid;
                                        createJSONData.JSONEntityData = data;
                                        createJSONData.schemaName = schemaPackName;
                                        createJSONData.cdsName    = cdsName;
                                        
                                        $.ajax({
                                            type: "POST",
                                            url: "/"+schemaPackName+"/xsds/shopfloor/AuthorizeReceivedMaterial.xsjs",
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
                                                ServerResponse.setText(JSON.stringify(response));
                                                loadMaterialMaster();
                                            }
                                        });
                                    } else {
                                        ServerResponse.setText("Please Select Approved Material Below.");
                                    }
                                    eSigDialog.close();
                                } else {
                                    eSignResponseTV.setText("Esign Respose: " + response);
                                }
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                        },
                    });
                }
            }
        });
        authorizeMaterialButton.setEnabled(false);
        var materialUserModel = new sap.ui.model.json.JSONModel();
        materialMasterDataTable.attachRowSelect(function(event) {
            var rowIndex = event.getParameter("rowContext");
            var status = materialUserModel.getProperty("QCStatus", rowIndex);
            if (status == "APPROVED") {
                authorizeMaterialButton.setEnabled(true);
                partMasterKey = materialUserModel.getProperty("PartMasterKey", rowIndex);
            } else {
                authorizeMaterialButton.setEnabled(false);
            }
        });

        function loadMaterialMaster() {
            var temparr = null;
            var tempVar = '';
            var tempSer = '';
            var viewData = {};
            viewData.TimeZone = [{
                ColumnName: "ManufacturedDate"
            }, {
                ColumnName: "RecievedDate"
            }, {
                ColumnName: "ExpiryDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.EntityName = "MaterialMaster";
            viewData.Limit = 500;
            console.log('partIdCombo.getValue()', partIdCombo.getValue());
            temparr = partIdCombo.getValue().split("__");
            if (temparr.length > 0) {
                tempVar = temparr[0];
                if (temparr[1] != null && temparr[1] != undefined && temparr[1] != '') {
                    tempSer = temparr[1];
                    console.log('varsion', tempSer);
                }
                console.log('tempVar 1', tempVar);
            }
            if (tempVar != null && tempVar != '') {
                viewData.Condition = [{
                    ColumnName: "PartNumber",
                    Value: tempVar
                }, {
                    ColumnName: "PartRevision",
                    Value: tempSer
                }];
            }
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                    wipPrint = datavalue;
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

        function loadRefresh() {
            partIdCombo.setValue("");
            var viewData = {};
            viewData.EntityName = "MaterialMaster";
            viewData.Limit = 500;
            viewData.TimeZone = [{
                ColumnName: "ManufacturedDate"
            }, {
                ColumnName: "RecievedDate"
            }, {
                ColumnName: "ExpiryDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                    wipPrint = datavalue;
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

        function verifyInputField() {
            var recievedstartDate = recievedDatePicker.getValue().substring(0, 10);
            var expiryendDate = expiryDatePicker.getValue().substring(0, 10);
            var manufacturedDate = manufacturedDatePicker.getValue().substring(0, 10);
            if (!poNumberFlag || poNumbertxt.getValue().trim() == '') {
                poNumbertxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "PO Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            if (!batchNumberflag || batchNumbertxt.getValue().trim() == '') {
                batchNumbertxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Receiving Batch Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            if (actualQtytxt.getValue().trim() == '') {
                actualQtytxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!actualQtyFlag) {
                mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
            }
            if (receivingQtytxt.getValue().trim() == '') {
                receivingQtytxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!receivingQtyFlag) {
                mbox("ERROR", "Receiving Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
            }
            if (lossQtytxt.getEditable() && (!lossQtyFlag || lossQtytxt.getValue().trim() == '')) {
                lossQtytxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            if (actualQtytxt.getValue().trim() == 0) {
                mbox("ERROR", "Actual Quantity", "This field should not be zero !");
                return false;
            }
            if (receivingQtytxt.getValue().trim() == 0) {
                mbox("ERROR", "Receiving Quantity", "This field should not be zero !");
                return false;
            }
           
            if (parseFloat(receivingQtytxt.getValue()) > parseFloat(actualQtytxt.getValue())) {
                mbox("ERROR", "Receiving Quantity", "Less than or Equal to Actual Quantity !");
                return false;
            }
            var totalloss = null;
            var lossReceived = parseFloat(receivingQtytxt.getValue());
            var lossQuantityValue = lossQtytxt.getValue();
            if (lossQuantityValue === "") {
                totalloss = lossReceived;
            } else {
                var loss = parseFloat(lossQuantityValue);
                totalloss = lossReceived + loss;
            }
            console.log("checking", totalloss);
            if (totalloss < parseFloat(actualQtytxt.getValue())) {
                mbox("ERROR", "Loss Reason", "Please select loss reason !");
                return false;
            }
            if (manufacturedDatePicker.getValue() == '') {
                manufacturedDatePicker.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Manufactured Date", "Please Select Manufactured Date!");
                return false;
            }
            if (expiryDatePicker.getValue() == '') {
                expiryDatePicker.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Expiry Date", "Please Select Expiry Date!");
                return false;
            }
            if (recievedDatePicker.getValue() == '') {
                recievedDatePicker.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Received Date", "Please Select Received Date!");
                return false;
            }
            if (expiryendDate < recievedstartDate) {
                mbox("ERROR", "Receiving Date", "Invalid Receiving Date");
                return false;
            }
            if (recievedstartDate < manufacturedDate) {
                mbox("ERROR", "Receiving Date", "Invalid Receiving Date");
                return false;
            }
            
            //**** Received and Actual Quantity Length Validation ***//
            var receivedLengthCheck = [];
            receivedLengthCheck = receivingQtytxt.getValue().split(".");
            if (receivedLengthCheck[0].length > 7) {
                mbox("ERROR", "Received Quantity ", "Please Enter the limited length eg:1234567.123 !");
                return false;
            }
            if (receivedLengthCheck[1] != undefined) {
                if (receivedLengthCheck[1].length > 3) {
                    mbox("ERROR", "Received Quantity ", "Please Enter the limited length eg:1234567.123 !");
                    return false;
                }
            }
            var actualdLengthCheck = [];
            actualdLengthCheck = actualQtytxt.getValue().split(".");
            if (actualdLengthCheck[0].length > 7) {
                mbox("ERROR", "Actual Quantity ", "Please Enter the limited length eg:1234567.123 !");
                return false;
            }
            if (actualdLengthCheck[1] != undefined) {
                if (actualdLengthCheck[1].length > 3) {
                    mbox("ERROR", "Actual Quantity ", "Please Enter the limited length eg:1234567.123 !");
                    return false;
                }
            }
            return true;
        }
        loadMaterialMaster();
        var wipButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var partId = partIdCombo.getValue();
                if (partId.trim() != "Select") PrintName();
                else PrintData();
            }
        });
        //mycode with PartName printData
        function PrintName() {
            var wipData = wipPrint;
            var wipNumber = wipData[0].PartNumber;
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
            winprint.document.write('<center><h2 style="font-family:Arial;"><u>RawMaterial Detailed Summary</u></h2></center>');
            winprint.document.write("<table ><tr><td><B>Part Name :</B></td><td> " + wipNumber + "</td></tr></table>");
            //*********Start  Work Order History Print**************//*  
            var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PO Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BatchNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QCStatus</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UOM</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Actual Quantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ApprovedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RejectedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ConsumedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Total Quantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossReason</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comment</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Supplier Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Transporter Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Manufacturer Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Manufactured Date</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Recieved Date</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Expiry Date</th>" + "</tr>";
            for (var windex = 0; windex < wipData.length; windex++) {
                if (wipData[windex].PONumber != null && wipData[windex].PONumber != undefined) {
                    PO_Number = wipData[windex].PONumber
                } else {
                    PO_Number = "";
                }
                if (wipData[windex].BatchNumber != null && wipData[windex].BatchNumber != undefined) {
                    Batch_Number = wipData[windex].BatchNumber
                } else {
                    Batch_Number = "";
                }
                if (wipData[windex].PartNumber != null && wipData[windex].PartNumber != undefined) {
                    Part_Number = wipData[windex].PartNumber
                } else {
                    Part_Number = "";
                }
                if (wipData[windex].QCStatus != null && wipData[windex].QCStatus != undefined) {
                    QC_Status = wipData[windex].QCStatus
                } else {
                    QC_Status = "";
                }
                if (wipData[windex].UOM != null && wipData[windex].UOM != undefined) {
                    UOMData = wipData[windex].UOM
                } else {
                    UOMData = "";
                }
                if (wipData[windex].ActualQuantity != null && wipData[windex].ActualQuantity != undefined) {
                    Actual_Quantity = wipData[windex].ActualQuantity
                } else {
                    Actual_Quantity = "";
                }
                if (wipData[windex].ReceivedQuantity != null && wipData[windex].ReceivedQuantity != undefined) {
                    Received_Quantity = wipData[windex].ReceivedQuantity
                } else {
                    Received_Quantity = "";
                }
                if (wipData[windex].ApprovedQuantity != null && wipData[windex].ApprovedQuantity != undefined) {
                    Approved_Quantity = wipData[windex].ApprovedQuantity
                } else {
                    Approved_Quantity = "";
                }
                if (wipData[windex].RejectedQuantity != null && wipData[windex].RejectedQuantity != undefined) {
                    Rejected_Quantity = wipData[windex].RejectedQuantity
                } else {
                    Rejected_Quantity = "";
                }
                if (wipData[windex].ConsumedQuantity != null && wipData[windex].ConsumedQuantity != undefined) {
                    Consumed_Quantity = wipData[windex].ConsumedQuantity
                } else {
                    Consumed_Quantity = "";
                }
                if (wipData[windex].TotalQuantity != null && wipData[windex].TotalQuantity != undefined) {
                    Total_Quantity = wipData[windex].TotalQuantity
                } else {
                    Total_Quantity = "";
                }
                if (wipData[windex].LossQuantity != null && wipData[windex].LossQuantity != undefined) {
                    Loss_Quantity = wipData[windex].LossQuantity
                } else {
                    Loss_Quantity = "";
                }
                if (wipData[windex].LossReason != null && wipData[windex].LossReason != undefined) {
                    Loss_Reason = wipData[windex].LossReason
                } else {
                    Loss_Reason = "";
                }
                if (wipData[windex].Comment != null && wipData[windex].Comment != undefined) {
                    CommentData = wipData[windex].Comment
                } else {
                    CommentData = "";
                }
                if (wipData[windex].SupplierName != null && wipData[windex].SupplierName != undefined) {
                    Supplier_Name = wipData[windex].SupplierName
                } else {
                    Supplier_Name = "";
                }
                if (wipData[windex].TransporterName != null && wipData[windex].TransporterName != undefined) {
                    Transporter_Name = wipData[windex].TransporterName
                } else {
                    Transporter_Name = "";
                }
                if (wipData[windex].ManufacturerName != null && wipData[windex].ManufacturerName != undefined) {
                    Manufacturer_Name = wipData[windex].ManufacturerName
                } else {
                    Manufacturer_Name = "";
                }
                if (wipData[windex].ManufacturedDate != null && wipData[windex].ManufacturedDate != undefined) {
                    Manufactured_Date = wipData[windex].ManufacturedDate
                } else {
                    Manufactured_Date = "";
                }
                if (wipData[windex].RecievedDate != null && wipData[windex].RecievedDate != undefined) {
                    Recieved_Date = wipData[windex].RecievedDate
                } else {
                    Recieved_Date = "";
                }
                if (wipData[windex].ExpiryDate != null && wipData[windex].ExpiryDate != undefined) {
                    Expiry_Date = wipData[windex].ExpiryDate
                } else {
                    Expiry_Date = "";
                }
                table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (PO_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QC_Status) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (UOMData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Received_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Approved_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Rejected_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Consumed_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Total_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Loss_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Loss_Reason) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Supplier_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Transporter_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Manufacturer_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Manufactured_Date) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recieved_Date) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Expiry_Date) + '</td>' + '</tr>';
            }
            winprint.document.write('</table><br><br>');
            winprint.document.write(table1);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        
        function PrintData() {
            var wipData = wipPrint;
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
            winprint.document.write('<center><h2 style="font-family:Arial;"><u>RawMaterial Detailed Summary</u></h2></center>');
           
            //*********Start  Work Order History Print**************//*  
            var table = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PO Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>BatchNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>QCStatus</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UOM</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Actual Quantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReceivedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ApprovedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RejectedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ConsumedQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Total Quantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossQuantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>LossReason</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comment</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Supplier Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Transporter Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Manufacturer Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Manufactured Date</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Recieved Date</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Expiry Date</th>" + "</tr>";
            for (var windex = 0; windex < wipData.length; windex++) {
            	
                if (wipData[windex].PONumber != null && wipData[windex].PONumber != undefined) {
                    PO_Number = wipData[windex].PONumber
                } else {
                    PO_Number = "";
                }
                if (wipData[windex].BatchNumber != null && wipData[windex].BatchNumber != undefined) {
                    Batch_Number = wipData[windex].BatchNumber
                } else {
                    Batch_Number = "";
                }
                if (wipData[windex].PartNumber != null && wipData[windex].PartNumber != undefined) {
                    Part_Number = wipData[windex].PartNumber
                } else {
                    Part_Number = "";
                }
                if (wipData[windex].QCStatus != null && wipData[windex].QCStatus != undefined) {
                    QC_Status = wipData[windex].QCStatus
                } else {
                    QC_Status = "";
                }
                if (wipData[windex].UOM != null && wipData[windex].UOM != undefined) {
                    UOMData = wipData[windex].UOM
                } else {
                    UOMData = "";
                }
                if (wipData[windex].ActualQuantity != null && wipData[windex].ActualQuantity != undefined) {
                    Actual_Quantity = wipData[windex].ActualQuantity
                } else {
                    Actual_Quantity = "";
                }
                if (wipData[windex].ReceivedQuantity != null && wipData[windex].ReceivedQuantity != undefined) {
                    Received_Quantity = wipData[windex].ReceivedQuantity
                } else {
                    Received_Quantity = "";
                }
                if (wipData[windex].ApprovedQuantity != null && wipData[windex].ApprovedQuantity != undefined) {
                    Approved_Quantity = wipData[windex].ApprovedQuantity
                } else {
                    Approved_Quantity = "";
                }
                if (wipData[windex].RejectedQuantity != null && wipData[windex].RejectedQuantity != undefined) {
                    Rejected_Quantity = wipData[windex].RejectedQuantity
                } else {
                    Rejected_Quantity = "";
                }
                if (wipData[windex].ConsumedQuantity != null && wipData[windex].ConsumedQuantity != undefined) {
                    Consumed_Quantity = wipData[windex].ConsumedQuantity
                } else {
                    Consumed_Quantity = "";
                }
                if (wipData[windex].TotalQuantity != null && wipData[windex].TotalQuantity != undefined) {
                    Total_Quantity = wipData[windex].TotalQuantity
                } else {
                    Total_Quantity = "";
                }
                if (wipData[windex].LossQuantity != null && wipData[windex].LossQuantity != undefined) {
                    Loss_Quantity = wipData[windex].LossQuantity
                } else {
                    Loss_Quantity = "";
                }
                if (wipData[windex].LossReason != null && wipData[windex].LossReason != undefined) {
                    Loss_Reason = wipData[windex].LossReason
                } else {
                    Loss_Reason = "";
                }
                if (wipData[windex].Comment != null && wipData[windex].Comment != undefined) {
                    CommentData = wipData[windex].Comment
                } else {
                    CommentData = "";
                }
                if (wipData[windex].SupplierName != null && wipData[windex].SupplierName != undefined) {
                    Supplier_Name = wipData[windex].SupplierName
                } else {
                    Supplier_Name = "";
                }
                if (wipData[windex].TransporterName != null && wipData[windex].TransporterName != undefined) {
                    Transporter_Name = wipData[windex].TransporterName
                } else {
                    Transporter_Name = "";
                }
                if (wipData[windex].ManufacturerName != null && wipData[windex].ManufacturerName != undefined) {
                    Manufacturer_Name = wipData[windex].ManufacturerName
                } else {
                    Manufacturer_Name = "";
                }
                if (wipData[windex].ManufacturedDate != null && wipData[windex].ManufacturedDate != undefined) {
                    Manufactured_Date = wipData[windex].ManufacturedDate
                } else {
                    Manufactured_Date = "";
                }
                if (wipData[windex].RecievedDate != null && wipData[windex].RecievedDate != undefined) {
                    Recieved_Date = wipData[windex].RecievedDate
                } else {
                    Recieved_Date = "";
                }
                if (wipData[windex].ExpiryDate != null && wipData[windex].ExpiryDate != undefined) {
                    Expiry_Date = wipData[windex].ExpiryDate
                } else {
                    Expiry_Date = "";
                }
                table += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (PO_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (QC_Status) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (UOMData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Received_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Approved_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Rejected_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Consumed_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Total_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Loss_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Loss_Reason) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (CommentData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Supplier_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Transporter_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Manufacturer_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Manufactured_Date) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recieved_Date) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Expiry_Date) + '</td>' + '</tr>';
            }
            winprint.document.write('</table><br><br>');
            winprint.document.write(table);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        layout.createRow(partNumberLabel, partIdCombo)
        layout.createRow(partNumberLabel, partIdCombo, searchButton, refreshButton, wipButton);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(7);
        serverResponseMLC.addContent(ServerResponse);
        layout.createRow(serverResponseMLC);
        var panel = new sap.ui.commons.Panel();
        panel.setTitle(new sap.ui.core.Title({
            text: "Detailed Summary Records"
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