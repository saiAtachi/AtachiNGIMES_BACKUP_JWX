sap.ui.jsview("com.atachi.base.shopfloor.Stock", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Stock";
    },
    createContent: function(oController) {
        var materialCols = {
            "cols": [{
                "ColumnName": "BillNumber",
                "BindingAttribute": "BillNumber"
            }, {
                "ColumnName": "ProductName",
                "BindingAttribute": "ProductName"
            }, {
                "ColumnName": "UOM",
                "BindingAttribute": "UOM"
            }, {
                "ColumnName": "OpentStock",
                "BindingAttribute": "OpentStock"
            }, {
                "ColumnName": "IssueQuantity",
                "BindingAttribute": "IssueQuantity"
            }, {
                "ColumnName": "Receipt",
                "BindingAttribute": "Receipt"
            }, {
                "ColumnName": "CloseStock",
                "BindingAttribute": "CloseStock"
            }, {
                "ColumnName": "CustomerName",
                "BindingAttribute": "CustomerName"
            }, {
                "ColumnName": "BrandName",
                "BindingAttribute": "BrandName"
            }, {
                "ColumnName": "RecievedDate",
                "BindingAttribute": "RecievedDate"
            }, {
                "ColumnName": "user Name",
                "BindingAttribute": "User"
            }, {
                "ColumnName": "Comment",
                "BindingAttribute": "Comment"
            }]
        };
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            widths: ['110px', '190px', '110px', '190px', '100px', '150px']
        });
        var lossQtyFlag = false;
        var receivingQtyFlag = false;
        var batchNumberflag = false;
        var poNumberFlag = false;
        var actualQtyFlag = false;
        var selectedPartVar = "";
        var selectedSuplrVar = "";
        var materialMasterDataTable = new sap.ui.table.DataTable({
            // width: "50%",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single
        });
        materialMasterDataTable.setWidth("2000px");
        var productNameLabel = new sap.ui.commons.Label({
            text: "Product Name:"
        });
        var productNameCombo = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        productNameCombo.attachChange(function() {
            var selectedPartName = productNameCombo.getValue();
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "MaterialMaster";
            oAttributeMapData.Condition = [{
                ColumnName: "ProductName",
                Value: selectedPartName
            }];
            oAttributeMapData.Projection = {
                BillNumber: true,
                UOM: true,
                ActualQuantity: true,
                ReceivedQuantity: true,
                TotalQuantity: true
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
                    billNumbertxt.setValue(data[0].BillNumber);
                    uomcombo.setValue(data[0].UOM);
                    receivingQtytxt.setValue(data[0].TotalQuantity);
                }
            });
            loadMaterialMaster();
            // getting table values -- end
        });
        var uomLabel = new sap.ui.commons.Label({
            text: "UOM:"
        });
        var uomcombo = new sap.ui.commons.TextField({
            editable: false
        });
        var receivingQtyLabel = new sap.ui.commons.Label({
            text: "Opening Stock:"
        });
        var receivingQtytxt = new sap.ui.commons.TextField({
            editable: false,
            /*
             * change : function() { receivingQtyFlag = false; var
             * currentValue = this.getValue(); this
             * .setValueState(sap.ui.core.ValueState.Error); if
             * (currentValue.trim() == "") mbox( "ERROR", "Receiving
             * Quantity", ValidationMessages.ATA_0016_EMPTY );
             * 
             * else if (!currentValue
             * .match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox(
             * "ERROR", "Receiving Quantity",
             * ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
             * 
             * 
             * else { this
             * .setValueState(sap.ui.core.ValueState.Success);
             * receivingQtyFlag = true; }
             *  }
             */
        });
        var issueQtyLabel = new sap.ui.commons.Label({
            text: "Issue Quantity:"
        });
        var issueQtytxt = new sap.ui.commons.TextField({
            editable: true,
            change: function() {
                actualQtyFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    actualQtyFlag = true;
                }
            }
        });
        var receiptLabel = new sap.ui.commons.Label({
            text: "Receipt:"
        });
        var receiptQtytxt = new sap.ui.commons.TextField({});
        var lossQtyLabel = new sap.ui.commons.Label({
            text: "Loss Quantity:"
        });
        var lossQtytxt = new sap.ui.commons.TextField({
            editable: false,
            change: function() {
                lossQtyFlag = false;
                // lossReasontxt.setEditable(false);
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue.trim() == "") mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0016_EMPTY);
                else if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) mbox("ERROR", "Loss Quantity", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                else if (parseFloat(currentValue) > parseFloat(receivingQtytxt.getValue())) mbox("ERROR", "Loss Quantity", "Loss Quantity Must Be Less Than Receiving Quantity");
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    lossQtyFlag = true;
                    // lossReasontxt.setEditable(true);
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
                var lossValue = parseFloat(issueQtytxt.getValue()) - parseFloat(receivingQtytxt.getValue());
                lossQtytxt.setValue(lossValue);
                lossReasontxt.setEditable(true);
            }
        });
        var commentLabel = new sap.ui.commons.Label({
            text: "Comment"
        });
        var commenttxt = new sap.ui.commons.TextArea({
            width: "150px"
        });
        var customerNameLabel = new sap.ui.commons.Label({
            text: "Customer Name:"
        });
        var customerCombo = new sap.ui.commons.DropdownBox({
            editable: true,
            maxPopupItems: 8
        });
        customerCombo.attachChange(function() {
            var selectedPartName = productNameCombo.getValue().split("__");
            selectedPartVar = selectedPartName[0];
            var selectedSupName = customerCombo.getValue();
            selectedSuplrVar = selectedSupName;
            loadMaterialMaster();
            // getting table values -- end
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
        oAttributeMapData_Supplier.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    customerCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].SupplierName
                    }));
                }
                customerCombo.setValue("");
            },
            error: function(response) {
                // console.log("Request
                // Failed==>",response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
        var billNumberLabel = new sap.ui.commons.Label({
            text: "Bill Number:"
        });
        var billNumbertxt = new sap.ui.commons.TextField({
            editable: false,
            /*
             * change : function() { poNumberFlag = false; var
             * currentValue = this.getValue().trim();
             * this.setValueState(sap.ui.core.ValueState.Error); if
             * (currentValue == '') mbox("ERROR","PO
             * Number",ValidationMessages.ATA_0016_EMPTY); else {
             * this.setValueState(sap.ui.core.ValueState.Success);
             * poNumberFlag = true; } }
             */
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
        oAttributeMapData_Transporter.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                        text: data[i].TransporterName
                    }));
                }
                transporterCombo.setValue("");
            }
        });
        var batchNumberLabel = new sap.ui.commons.Label({
            text: "Receiving Batch Number:"
        });
        var batchNumbertxt = new sap.ui.commons.TextField({
            editable: false,
            /*
             * change : function() { batchNumberflag = false; var
             * currentValue = this.getValue().trim();
             * this.setValueState(sap.ui.core.ValueState.Error); if
             * (currentValue == "") mbox("ERROR","Receiving Batch
             * Number",ValidationMessages.ATA_0016_EMPTY); else {
             * this.setValueState(sap.ui.core.ValueState.Success);
             * batchNumberflag = true; } }
             */
        });
        var brandNameLabel = new sap.ui.commons.Label({
            text: "Brand Name:"
        });
        var brandNameCombo = new sap.ui.commons.DropdownBox({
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
        oAttributeMapData_Manufacturer.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    brandNameCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].ManufacturerName
                    }));
                }
                brandNameCombo.setValue("");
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
        /*var data = {
        	dateValueManufactured : new Date(),
        	dateValueExpiry : new Date(),
        	dateValueReceived : new Date()
        };

        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);*/
        // Manufactured date.
        fromDateLable = new sap.ui.commons.Label({
            text: "From Date:",
            labelFor: "startDateDropBox"
        });
        startDateDropBox = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yy-MM-dd"
                })
            }
        }).setTooltip("Select Manufacturing Date");
        // Expiration date.
        toDateLable = new sap.ui.commons.Label({
            text: "To Date:",
            labelFor: "endDateDropBox"
        });
        // this variable is use to select part created Date.
        endDateDropBox = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dateValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yy-MM-dd"
                })
            }
        }).setTooltip("Select Expiration Date");
        endDateDropBox.attachChange(function() {
            dateByCall();
        });
        var processMaterialButton = new sap.ui.commons.Button({
            text: "Submit Material",
            press: processMaterial
        });
        var printMaterialButton = new sap.ui.commons.Button({
            text: "Print Stock",
            press: printStock
        });
        /*
         * var authorizeMaterialButton = new
         * sap.ui.commons.Button( { text : "Authorize Material",
         * press : authorizeMaterial });
         */
        // var failButton = new sap.ui.commons.Button({text:
        // "Fail"});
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
                for (var i = 0; i < data.length; i++) {
                    productNameCombo.addItem(new sap.ui.core.ListItem({
                        text: data[i].PartName
                    }));
                }
                try {
                    productNameCombo.fireChange();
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
                lossDefectscombo.addItem(new sap.ui.core.ListItem({
                    text: "NA"
                }));
                for (var i = 0; i < data.length; i++) {
                    // console.log(data[i].Category);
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
                var receipt = 0;
                if (receiptQtytxt.getValue() == null && receiptQtytxt.getValue() == undefined) {
                    receipt = 0;
                } else receipt = parseFloat(receiptQtytxt.getValue());
                data.ProductName = productNameCombo.getValue();
                data.BillNumber = billNumbertxt.getValue();
                data.UOM = uomcombo.getValue();
                data.OpentStock = parseFloat(receivingQtytxt.getValue());
                data.IssueQuantity = parseFloat(issueQtytxt.getValue());
                data.Receipt = receipt;
                data.CustomerName = customerCombo.getValue();
                data.BrandName = transporterCombo.getValue();
                data.Comment = commenttxt.getValue();
                data.User = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    ProductName: productNameCombo.getValue(),
                    CustomerName: customerCombo.getValue()
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/MaterialMasterStock.xsjs",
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
                        // console.log("Result==>",response);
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
                    eSignData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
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
                            // console.log("Result==>",response);
                            // console.log("Esign
                            // Respose:
                            // ",response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                // console.log("Soming
                                // went
                                // wrong...Check
                                // with
                                // Administrator");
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
                                        createJSONData.cdsName = cdsName;
                                        $.ajax({
                                            type: "POST",
                                            url: "/" + schemaPackName + "/xsds/shopfloor/AuthorizeReceivedMaterial.xsjs",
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
                                                // console.log("Result==>",response);
                                                ServerResponse.setText(JSON.stringify(response));
                                                // loadMaterialMaster();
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
        // authorizeMaterialButton.setEnabled(false);
        var materialUserModel = new sap.ui.model.json.JSONModel();
        materialMasterDataTable.attachRowSelect(function(event) {
            var rowIndex = event.getParameter("rowContext");
            // var status =
            // materialUserModel.getProperty("QCStatus",
            // rowIndex);
            // var PartNumberT =
            // materialUserModel.getProperty("PartNumber",
            // rowIndex);
            var PONumberT = materialUserModel.getProperty("PONumber", rowIndex);
            var BatchNumberV = materialUserModel.getProperty("BatchNumber", rowIndex);
            var ReceivedQuantityV = materialUserModel.getProperty("ReceivedQuantity", rowIndex);
            var SupplierNameV = materialUserModel.getProperty("SupplierName", rowIndex);
            billNumbertxt.setValue(PONumberT);
            batchNumbertxt.setValue(BatchNumberV);
            receivingQtytxt.setValue(ReceivedQuantityV);
            customerCombo.setValue(SupplierNameV);
            console.log('ReceivedQuantityV', ReceivedQuantityV);
            console.log('BatchNumberV', BatchNumberV);
            console.log('PONum', PONumberT);
            if (status == "APPROVED") {
                // authorizeMaterialButton.setEnabled(true);
                partMasterKey = materialUserModel.getProperty("PartMasterKey", rowIndex);
            }
            /*
             * else {
             * authorizeMaterialButton.setEnabled(false); }
             */
        });
        var materialPrintData = null;

        function loadMaterialMaster() {
            var viewData = {};
            viewData.EntityName = "MaterialStock";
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
                    // console.log("datavalue",
                    // datavalue);
                    // console.log("datavalue For one
                    // value: ", datavalue[0].PONumber);
                    materialPrintData = datavalue;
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

        function dateByCall() {
            var startDate = startDateDropBox.getValue();
            var endDate = endDateDropBox.getValue();
            var startday = startDate.split(" ");
            var endday = endDate.split(" ");
            var sday = startday[1].split(",");
            var eday = endday[1].split(",");
            console.log("startdate", sday[0] + "-" + startday[0] + "-" + startday[2]);
            console.log("enddate", eday[0] + "-" + startday[0] + "-" + endday[2]);
            var sDate = sday[0] + "-" + startday[0] + "-" + startday[2];
            var eDate = eday[0] + "-" + startday[0] + "-" + endday[2];
            var viewData = {};
            viewData.EntityName = "MaterialStock";
            viewData.startDate = sDate;
            viewData.endDate = eDate;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/selectByDateBetween.xsjs",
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
                    materialPrintData = data;
                    materialUserModel.setData({
                        rows: data,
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
                },
            });
        }

        function printStock() {
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            // var unitNo=unitNumberTF.getValue();
            // var orderNo=orderNumberTV.getText();
            // var orderItemNo=rderItemNumberTV.getText();
            // var pcDate=plannedCompletionDateTV.getText();
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body background=Lightblue>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();return false" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">Material Stock Report</h2></center>');
            var materialData = materialPrintData;
            var table1 = "<h3>Material Stock History</h3>" + "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ProductName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Bill Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Open Stock</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Issue Quantity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receipt</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Close Stock</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Customer Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Brand Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Received Date</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comment</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>User Name</th>" + "</tr>";
            for (var i = 0; i < materialData.length; i++) {
                table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].ProductName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].BillNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].OpentStock) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].IssueQuantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].Receipt) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].CloseStock) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].CustomerName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].BrandName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].RecievedDate) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].Comment) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (materialData[i].User) + '</td>' + '</tr>';
            }
            winprint.document.write('</table>');
            winprint.document.write(table1);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }

        function verifyInputField() {
            var recievedstartDate = recievedDatePicker.getValue().substring(0, 10);
            var expiryendDate = endDateDropBox.getValue().substring(0, 10);
            var manufacturedDate = startDateDropBox.getValue().substring(0, 10);
            if (issueQtytxt.getValue().trim() == '') {
                issueQtytxt.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Actual Quantity", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        loadMaterialMaster();
        layout.createRow(productNameLabel, productNameCombo, billNumberLabel, billNumbertxt, uomLabel, uomcombo);
        layout.createRow(receivingQtyLabel, receivingQtytxt, issueQtyLabel, issueQtytxt, receiptLabel, receiptQtytxt);
        layout.createRow(customerNameLabel, customerCombo, brandNameLabel, brandNameCombo, commentLabel, commenttxt);
        layout.createRow(fromDateLable, startDateDropBox, toDateLable, endDateDropBox);
        layout.createRow(processMaterialButton, "", printMaterialButton);
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(7);
        serverResponseMLC.addContent(ServerResponse);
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