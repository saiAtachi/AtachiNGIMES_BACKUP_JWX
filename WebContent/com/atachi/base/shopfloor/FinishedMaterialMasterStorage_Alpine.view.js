sap.ui.jsview("com.atachi.base.shopfloor.FinishedMaterialMasterStorage_Alpine", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.FinishedMaterialMasterStorage_Alpine";
    },
    createContent: function(oController) {
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 4,
            widths: ['160px', '160px', '200px', '160px', '160px', '160px']
        });
        arraybatch = [];
        var data = {
            dataValue: new Date(),
        };
        var esignValue = null;
        var approvedQty = null;
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        var finishedGoodKey = null;
        // var weighedQtyFlag = false;
        var customerNameLabel = null;
        var customerNameCombo = null;
        var customerOrderNumberLabel = null;
        var customerOrderNumberCombo = null;
        var customerOrderDateLabel = null;
        var customerOrderDateText = null;
        var productNameLabel = null;
        var productNameCombo = null;
        var batchNumberLabel = null;
        var batchNumberText = null;
        /*
         * var equipmentNameLabel =null; var equipmentNameCombo
         * =null;
         */
        var plannedQtyLabel = null;
        var plannedQtyText = null;
        var pricePerLabel = null;
        var pricePerText = null;
        var uomLabel = null;
        var deliveryDateLabel = null;
        var deliveryDateText = null;
        var shippingRemarksLabel = null;
        var shippingRemarksText = null;
        var shippingInformationLabel = null;
        var shippingInformationText = null;
        var sampleLabel = null;
        var partNumberGlobal = null;
        var bomGlobal = null;
        var customerOrderNumberflag = null;
        var productQtyFlag = null;
        var pricePerFlag = null;
        weighingCols = {
            "cols": [
                /*
                 * { "ColumnName" : "CustomerName",
                 * "BindingAttribute" : "CustomerName" , "width":
                 * "130px" }, { "ColumnName" :
                 * "CustomerOrderNumber", "BindingAttribute" :
                 * "CustomerOrderNumber", "width": "140px"
                 * 
                 * },{ "ColumnName" : "CustomerOrderDate",
                 * "BindingAttribute" : "CustomerOrderDate",
                 * "width": "140px" },
                 */
                {
                    "ColumnName": "Batch Number",
                    "BindingAttribute": "BatchNumber",
                    "width": "80px"
                }, {
                    "ColumnName": "ProductName",
                    "BindingAttribute": "ProductName",
                    "width": "80px"
                }, {
                    "ColumnName": "Produced Quantity",
                    "BindingAttribute": "Quantity",
                    "width": "80px"
                }, {
                    "ColumnName": "Approved Quantity",
                    "BindingAttribute": "ApprovedQuantity",
                    "width": "80px"
                }, {
                    "ColumnName": "ProductStatus",
                    "BindingAttribute": "ProductStatus",
                    "width": "70px"
                }, {
                    "ColumnName": "Price",
                    "BindingAttribute": "Price",
                    "width": "50px"
                },
                /*
                 * { "ColumnName" : "ShippingRemarks",
                 * "BindingAttribute" : "ShippingRemarks", "width":
                 * "70px" }, { "ColumnName" : "ShippingInstruction",
                 * "BindingAttribute" : "ShippingInstruction",
                 * "width": "70px" },
                 */
                {
                    "ColumnName": "CreatedBy",
                    "BindingAttribute": "CreatedBy",
                    "width": "70px"
                }, {
                    "ColumnName": "ApprovedBy",
                    "BindingAttribute": "ApprovedBy",
                    "width": "70px"
                }, {
                    "ColumnName": "DeliveryDate",
                    "BindingAttribute": "DeliveryDate",
                    "width": "130px"
                }
            ]
        };
        WEIGHING_PROJECTION = {
            FinishedGoodKey: true,
            CustomerName: true,
            CustomerOrderNumber: true,
            CustomerOrderDate: true,
            ProductName: true,
            Quantity: true,
            Price: true,
            BatchNumber: true,
            DeliveryDate: true,
            ShippingRemarks: true,
            ShippingInstruction: true,
            ApprovedQuantity: true,
            CreatedBy: true,
            ApprovedBy: true,
            ProductStatus: true
        };
        sampleLabel = new sap.ui.commons.Label({
            text: ""
        });
        customerNameLabel = new sap.ui.commons.Label({
            text: "Customer Name:"
        });
        customerNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Customer Name",
            editable: true
        });
        customerOrderNumberLabel = new sap.ui.commons.Label({
            text: "Customer Order Number:"
        });
        customerOrderNumberCombo = new sap.ui.commons.TextField({
            tooltip: "Customer Order Number",
            editable: true,
            change: function() {
                customerOrderNumberflag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Ingredient", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Ingredient", ValidationMessages.ATA_0016_EMPTY);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    customerOrderNumberflag = true;
                }
            }
        });
        productNameLabel = new sap.ui.commons.Label({
            text: "Product Name:"
        });
        productNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "Product Name",
            editable: true
        });
        customerOrderDateLabel = new sap.ui.commons.Label({
            text: "Customer Order Date:"
        });
        /*
         * customerOrderDateText = new
         * sap.ui.commons.TextField({ tooltip : "Customer Order
         * Date" });
         */
        customerOrderDateText = new sap.ui.commons.DatePicker();
        customerOrderDateText.setYyyymmdd(new Date());
        // customerOrderDateText.setYyyymmdd("20100101");
        customerOrderDateText.setLocale("en-US"); // Try with
        // "de" or
        // "fr"
        // instead!
        customerOrderDateText.attachChange(function(oEvent) {
            if (oEvent.getParameter("invalidValue")) {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
            } else {
                oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
            }
        });
        /*
         * <div class="input-group date form_datetime col-md-5"
         * data-date="2015-09-16T05:25:07Z" data-date-format="dd
         * MM yyyy - HH:ii p" data-link-field="dtp_input1">
         * <input class="form-control" size="16" type="text"
         * value="" readonly> <span class="input-group-addon"><span
         * class="glyphicon glyphicon-th"></span></span>
         * </div>
         */
        /* <input type="hidden" id="dtp_input1" value="" /><br/> */
        plannedQtyLabel = new sap.ui.commons.Label({
            text: "Product Quantity:"
        });
        plannedQtyText = new sap.ui.commons.TextField({
            tooltip: "Product Quantity",
            editable: false
            /*
             * , change : function() {var currentValue =
             * this.getValue(); if (!currentValue
             * .match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
             * productQtyFlag = false; this
             * .setValueState(sap.ui.core.ValueState.Error);
             * mbox("ERROR", "Product Qty",
             * ValidationMessages.ATA_0090_FLOAT_OR_INTEGER); }else
             * if (this.getValue() == '' || this.getValue() == null) {
             * mbox("ERROR", "Product Qty",
             * ValidationMessages.ATA_0016_EMPTY);
             *  } else {
             * this.setValueState(sap.ui.core.ValueState.Success);
             * productQtyFlag = true; }
             *  }
             */
        });
        pricePerLabel = new sap.ui.commons.Label({
            text: "Price Per:"
        });
        pricePerText = new sap.ui.commons.TextField({
            tooltip: "Price ",
            change: function() {
                var currentValue = this.getValue();
                if (!currentValue.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
                    pricePerFlag = false;
                    this.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Price Per", ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
                } else if (this.getValue() == '' || this.getValue() == null) {
                    mbox("ERROR", "Price Per", ValidationMessages.ATA_0016_EMPTY);
                } else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    pricePerFlag = true;
                }
            }
        });
        batchNumberLabel = new sap.ui.commons.Label({
            text: "Batch No:"
        });
        batchNumberText = new sap.ui.commons.DropdownBox({
            tooltip: "Batch No",
            editable: true
        });
        /*	stripPerBoxLabel = new sap.ui.commons.Label({
        		text : "No Of Strip Per Box:"
        	});

        	stripPerBoxText = new sap.ui.commons.TextField({
        		tooltip : "Strip Per Box",
        		editable : true,enabled:false,change : function() {
        			var currentValue = this.getValue();
        			if (!currentValue
        					.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
        				tripPerBoxFlag = false;
        				this
        						.setValueState(sap.ui.core.ValueState.Error);
        				mbox(
        						"ERROR",
        						"Strips Per Box",
        						ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
        			} else if (this.getValue() == ''
        					|| this.getValue() == null) {
        				mbox(
        						"ERROR",
        						"Strips Per Box",
        						ValidationMessages.ATA_0016_EMPTY);

        			} else {
        				this
        						.setValueState(sap.ui.core.ValueState.Success);
        				tripPerBoxFlag = true;
        			}

        		}
        	});
        	
        	tablePerStripLabel = new sap.ui.commons.Label({
        		text : "Tablet Per Strip:"
        	});

        	tablePerStripText = new sap.ui.commons.TextField({
        		tooltip : "Tablet Per Strip",
        		editable : true,enabled:false,change : function() {
        			var currentValue = this.getValue();
        			if (!currentValue
        					.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
        				tripPerBoxFlag = false;
        				this
        						.setValueState(sap.ui.core.ValueState.Error);
        				mbox(
        						"ERROR",
        						"Tablet Per Strip",
        						ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
        			} else if (this.getValue() == ''
        					|| this.getValue() == null) {
        				mbox(
        						"ERROR",
        						"Tablet Per Strip",
        						ValidationMessages.ATA_0016_EMPTY);

        			} else {
        				this
        						.setValueState(sap.ui.core.ValueState.Success);
        				tripPerBoxFlag = true;
        			}

        		}
        	});
        	
        	boxQuantityLabel = new sap.ui.commons.Label({
        		text : "Box Quantity:"
        	});

        	boxQuantityText = new sap.ui.commons.TextField({
        		tooltip : "Box Quantity",
        		editable : true,enabled:false
        	});*/
        uomLabel = new sap.ui.commons.Label({
            text: ""
        });
        deliveryDateLabel = new sap.ui.commons.Label({
            text: "Delivery Date:"
        });
        // var oDatePicker1 = new
        // sap.ui.commons.DatePicker('date1');
        /*
         * retestDateText = new sap.ui.commons.DatePicker(
         *  { width : "10em", value : { path : "/dataValue",
         * readonly : "true", type : new
         * sap.ui.model.type.Date({ pattern : "yyyy-MM-dd"
         * },{minimum:retestDateValidation}) }
         * }).setTooltip("Select Recieved Date");
         * 
         */
        var retestDateValidation = new Date();
        retestDateValidation.setDate(retestDateValidation.getDate());
        deliveryDateText = new sap.ui.commons.DatePicker({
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
        shippingRemarksLabel = new sap.ui.commons.Label({
            text: "Shipping Remarks:"
        });
        shippingRemarksText = new sap.ui.commons.TextArea({
            tooltip: "Shipping Remarks"
        });
        shippingInformationLabel = new sap.ui.commons.Label({
            text: "Shipping Information:"
        });
        shippingInformationText = new sap.ui.commons.TextArea({
            tooltip: "Shipping Information"
        });
        /*
         * var createweighing= new sap.ui.commons.Button({ text :
         * "Create Weighing&Dispensing", style :
         * sap.ui.commons.ButtonStyle.Accept, press:
         * createweighingandDispensing });
         */
        var addWeighing = new sap.ui.commons.Button({
            text: "Create Product",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addweight
        });
        /*
         * var printBatch= new sap.ui.commons.Button({ text :
         * "Print Batch", style :
         * sap.ui.commons.ButtonStyle.Accept, press: batchPrint
         * });
         */
        var approve = new sap.ui.commons.Button({
            text: "Authorize Product",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                esignValue = "UPDATE";
                addESignatureContents();
            }
        });
        var dispense = new sap.ui.commons.Button({
            text: "Deliver Product",
            enabled: false,
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                esignValue = "FINALUPDATE";
                addESignatureContents();
            }
        });
        var finishedTable = new sap.ui.table.DataTable({
            title: "Finished Goods Store Table",
            visibleRowCount: 8,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // customerOrderDateText.setValue(CONTEXT_OBJECT.EmployeeName);
        onInitLoad();
        onitDataLoad();
        onitBatchLoad();
        // addWeighing.setEnabled(false);
        function onInitLoad() {
            var equiLoad = {};
            equiLoad.EntityName = "Customer";
            equiLoad.Projection = {
                CustomerName: true
            };
            equiLoad.schemaName = schemaPackName;
            equiLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(equiLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(equip) {
                    console.log("sample", equip);
                    var customerTemplate = new sap.ui.core.ListItem({
                        text: "{customerFromPath>CustomerName}"
                    });
                    var customerModel = new sap.ui.model.json.JSONModel();
                    customerModel.setData({
                        customerPathRows: equip
                    });
                    sap.ui.getCore().setModel(customerModel, "customerFromPath");
                    customerNameCombo.bindItems("customerFromPath>/customerPathRows", customerTemplate);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function onitBatchLoad() {
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "UNIT_FINISHED"
            };
            onChangeLoad.Projection = {
                UnitKey: {
                    PartKey: {
                        PartName: true,
                        PartRevision: true
                    }
                }
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    for (var i = 0; i < returnValue.length; i++) {
                        productNameCombo.addItem(new sap.ui.core.ListItem({
                            text: returnValue[i].UnitKey.PartKey.PartName + "__" + returnValue[i].UnitKey.PartKey.PartRevision
                        }));
                    }
                    if (returnValue != null && returnValue.length > 0) {
                        try {
                            productNameCombo.setValue(returnValue[0].UnitKey.UnitNumber);
                            productNameCombo.fireChange(batchNumberText.getValue());
                        } catch (e) {
                            console.log("from", e);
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

        function onitDataLoad() {
            var finsihedweighingModel = new sap.ui.model.json.JSONModel();
            var equiLoad = {};
            equiLoad.EntityName = "FinishedGoodStore";
            equiLoad.Projection = WEIGHING_PROJECTION;
            equiLoad.schemaName = schemaPackName;
            equiLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(equiLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(equip) {
                    console.log("equip", equip);
                    finsihedweighingModel.setData({
                        rowvalue: equip,
                        weighingCols: weighingCols
                    });
                    finishedTable.setModel(finsihedweighingModel);
                    finishedTable.bindAggregation("columns", "/weighingCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        var bindwidth = oContext.getProperty("width");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            width: bindwidth,
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    finishedTable.bindRows("/rowvalue");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }
        var eSignResponseTV = new sap.ui.commons.TextView();
        var weighingDialog = new sap.ui.commons.Dialog();
        weighingDialog.setKeepInWindow(true);
        weighingDialog.setWidth("500px");
        weighingDialog.setHeight("300px");
        weighingDialog.addButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        weighingDialog.setDefaultButton(buttonClose);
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
        var eSignPlannedQtyLabel = new sap.ui.commons.Label({
            text: "Approved Qty:",
            labelFor: "Approved Qty"
        });
        var eSignPlannedQty = new sap.ui.commons.TextField({
            enabled: false
        });
        var eSignWeighedQtyLabel = new sap.ui.commons.Label({
            text: "Weighed Qty:",
            labelFor: "Weighed Qty"
        });
        var eSignWeighedQty = new sap.ui.commons.TextField({
            change: function() {
                var plannedQty = eSignPlannedQty.getValue();
                if (parseFloat(this.getValue()) > parseFloat(plannedQty)) {
                    eSignResponseTV.setText("Please Enter the Valid Quantity");
                }
            }
        });
        var eSignDelivered = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Delivered"
        });
        eSignDelivered.attachPress(function() {
            if (inputCheck) {
                var createJSONData = {};
                var data = {};
                data.finishedGoodKey = finishedGoodKey;
                data.Status = "AUTHORIZED";
                // data.authorizedBy = userid;
                data.contentValue = esignValue;
                data.weighedQty = eSignWeighedQty.getValue();
                createJSONData.JSONEntityData = data;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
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
                        onitDataLoad();
                        dispense.setEnabled(false);
                        weighingDialog.close();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Check All the Fields");
            }
        });

        function inputCheck() {
            if (eSignWeighedQty.getValue() != null && eSignWeighedQty.getValue() != "") {
                eSignResponseTV.setText("Please Enter the Weighed Qty");
                return false;
            }
            if (eSignPlannedQty.getValue() != null && eSignPlannedQty.getValue() != "") {
                eSignResponseTV.setText("Please Enter the Approved Qty");
                return false;
            }
        }

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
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
                            console.log("Result==>", response);
                            console.log("Esign Respose: ", response);
                            eSignResponseTV.setText("Esign Respose: " + response);
                            if (typeof response === "undefined") {
                                eSignResponseTV.setText("Soming went wrong...Check with Administrator");
                                console.log("Soming went wrong...Check with Administrator");
                            } else {
                                if (response === "loginSuccess") {
                                    eSignResponseTV.setText("Esign Respose1: " + response);
                                    // oController.startUnit();
                                    if (esignValue == "UPDATE") {
                                        var createJSONData = {};
                                        var data = {};
                                        data.finishedGoodKey = finishedGoodKey;
                                        data.Status = "AUTHORIZED";
                                        data.authorizedBy = userid;
                                        data.contentValue = esignValue;
                                        createJSONData.JSONEntityData = data;
                                        createJSONData.schemaName = schemaPackName;
                                        createJSONData.cdsName = cdsName;
                                        $.ajax({
                                            type: "POST",
                                            url: "/" + schemaPackName + "/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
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
                                                onitDataLoad();
                                                approve.setEnabled(false);
                                            },
                                            error: function(response) {
                                                console.log("Request Failed==>", response);
                                                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                                else ServerResponse.setText("Invalid Service Name");
                                            },
                                        });
                                        weighingDialog.close();
                                    } else {
                                        eSignPlannedQty.setValue("");
                                        eSignWeighedQty.setValue("");
                                        unitDialogLayout.removeAllRows();
                                        unitDialogLayout.createRow(eSignPlannedQtyLabel, eSignPlannedQty);
                                        unitDialogLayout.createRow(eSignWeighedQtyLabel, eSignWeighedQty);
                                        unitDialogLayout.createRow(eSignDelivered);
                                        var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                                        unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
                                        eSignPlannedQty.setValue(approvedQty);
                                    }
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
        approve.setEnabled(false);
        var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        weighingDialog.addContent(unitDialogLayout);
        var batchDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '400px',
            columns: 3,
            widths: ['200px', '200px', ]
        });
        var unitbuttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        var batchPrintTV = new sap.ui.commons.TextView();
        var batchDialog = new sap.ui.commons.Dialog();
        batchDialog.setKeepInWindow(true);
        batchDialog.setWidth("500px");
        batchDialog.setHeight("300px");
        batchDialog.addButton(unitbuttonClose);
        batchDialog.setDefaultButton(unitbuttonClose);

        function batchPrint() {
            console.log("Hi", arraybatch);
            batchPrintTV.setText("finishedGoodKey:    " + arraybatch[0] + "\n" + "BatchNo:       " + arraybatch[1] + "\n" + "BomName:       " + arraybatch[2] + "\n" + "BomItemName:   " + arraybatch[3] + "\n" + "IngredientName:" + arraybatch[4] + "\n" + "RecommendedWeight:" + arraybatch[5] + "\n" + "EquipmentName: " + arraybatch[6] + "\n" + "OperatorName:  " + arraybatch[7] + "\n");
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            batchDialogLayout.createRow(eSignResponseCell.addContent(batchPrintTV));
            batchDialog.addContent(batchDialogLayout);
            batchDialog.open();
        }

        function addApproval() {
            addESignatureContents();
        }

        function addESignatureContents() {
            unitDialogLayout.removeAllRows();
            eSignUserTF.setValue("");
            eSignPasswordTF.setValue("");
            eSignResponseTV.setText("");
            weighingDialog.setTitle("Electronic Signature Required");
            unitDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            unitDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            unitDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            unitDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));
            weighingDialog.open();
        }

        function addweight() {
            if (InputField()) {
                var weighingData = {};
                var createJSONData = {};
                weighingData.ContextId = CONTEXT_OBJECT.EmployeeName;
                weighingData.batchNo = batchNumberText.getValue();
                weighingData.customerName = customerNameCombo.getValue();
                weighingData.customerOrderNumber = customerOrderNumberCombo.getValue();
                weighingData.customerOrderDate = customerOrderDateText.getValue();
                weighingData.Quantity = plannedQtyText.getValue();
                weighingData.deliveryDate = deliveryDateText.getValue();
                weighingData.price = pricePerText.getValue();
                weighingData.shippingRemarks = shippingRemarksText.getValue();
                weighingData.shippingInformation = shippingInformationText.getValue();
                weighingData.partNumber = productNameCombo.getValue();
                weighingData.contentValue = "NEW";
                createJSONData.JSONEntityData = weighingData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/CreateFinishedGoodsStore.xsjs",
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
                        finishedTable.clearSelection();
                        ServerResponse.setText(data);
                        onitDataLoad();
                        productNameCombo.fireChange(batchNumberText.getValue());
                        clearAllfields();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please Enter All the Fields");
            }
        }

        function InputField() {
            if (batchNumberText.getValue().trim() == '' || batchNumberText.getValue().trim() == null) {
                mbox("ERROR", "Batch Number", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (customerNameCombo.getValue().trim() == '' || customerNameCombo.getValue().trim() == null) {
                mbox("ERROR", "Customer Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!customerOrderNumberflag) {
                mbox("ERROR", "Customer Order Number", "Please Enter the Customer Order Number");
                return false;
            }
            /*
             * else if(equipmentNameCombo.getValue()=='' ||
             * equipmentNameCombo.getValue()==null) {
             * mbox("ERROR","EquipmentName",ValidationMessages.ATA_0016_EMPTY);
             * return false; }
             */
            else if (customerOrderDateText.getValue().trim() == '' || customerOrderDateText.getValue().trim() == null) {
                mbox("ERROR", "Customer Order Date", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (plannedQtyText.getValue().trim() == '' || plannedQtyText.getValue().trim() == null) {
                mbox("ERROR", "Product Quantity", "Please Enter The Product Quantity");
                return false;
            } else if (deliveryDateText.getValue().trim() == '' || deliveryDateText.getValue().trim() == null) {
                mbox("ERROR", "Delivery Date", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!pricePerFlag) {
                mbox("ERROR", "Price", "Please Enter The Price Per");
                return false;
            } else if (shippingRemarksText.getValue().trim() == null || shippingRemarksText.getValue().trim() == '') {
                mbox("ERROR", "Shipping Remarks", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (shippingInformationText.getValue().trim() == null || shippingInformationText.getValue().trim() == '') {
                mbox("ERROR", "Shipping Remarks", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            /*
             * else if(weighedQtyFlag==false) {
             * mbox("ERROR","Weighed Qty","Should be Integer or
             * Float"); return false; }
             */
            else return true;
        }
        productNameCombo.attachChange(function() {
            var productCombo = productNameCombo.getValue().split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "UNIT_FINISHED",
                UnitKey: {
                    PartKey: {
                        PartName: productCombo[0],
                        PartRevision: productCombo[1]
                    }
                }
            };
            onChangeLoad.Projection = {
                UnitKey: {
                    UnitNumber: true,
                    PartKey: {
                        UOM: true
                    }
                },
                QtyCreated: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    var receivingbatchTemplate = new sap.ui.core.ListItem({
                        text: "{receivingbatchFromPath>UnitKey/UnitNumber}"
                    });
                    var batchItemModel = new sap.ui.model.json.JSONModel();
                    batchItemModel.setData({
                        batchItemPathRows: returnValue
                    });
                    sap.ui.getCore().setModel(batchItemModel, "receivingbatchFromPath");
                    batchNumberText.bindItems("receivingbatchFromPath>/batchItemPathRows", receivingbatchTemplate);
                    if (returnValue.length > 0) {
                        try {
                            plannedQtyText.setValue(returnValue[0].QtyCreated);
                            pricePerLabel.setText("Price Per(" + returnValue[0].UnitKey.PartKey.UOM + "):");
                            batchNumberText.setValue(returnValue[0].UnitKey.UnitNumber);
                            // batchNumberText.fireChange(batchNumberText.getValue());
                        } catch (e) {
                            console.log("from", e);
                        }
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        batchNumberText.attachChange(function() {
            var productCombo = productNameCombo.getValue().split("__");
            var onChangeLoad = {};
            onChangeLoad.EntityName = "RuntimeUnitStatus";
            onChangeLoad.Match = {
                Status: "UNIT_FINISHED",
                UnitKey: {
                    PartKey: {
                        PartName: productCombo[0],
                        PartRevision: productCombo[1]
                    }
                }
            };
            onChangeLoad.Condition = [{
                ColumnName: "UnitKey.UnitNumber",
                Value: batchNumberText.getValue()
            }];
            onChangeLoad.Projection = {
                UnitKey: {
                    PartKey: {
                        UOM: true
                    }
                },
                QtyCreated: true
            };
            onChangeLoad.schemaName = schemaPackName;
            onChangeLoad.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(onChangeLoad),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(returnValue) {
                    plannedQtyText.setValue(returnValue[0].QtyCreated);
                    pricePerLabel.setText("Price Per(" + returnValue[0].UnitKey.PartKey.UOM + "):");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        });
        finishedTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = finishedTable.getModel();
            var status = data.getProperty("ProductStatus", selectedRowIndex);
            if (status == "APPROVED") {
                approve.setEnabled(true);
                finishedGoodKey = data.getProperty("FinishedGoodKey", selectedRowIndex);
            } else if (status == "AUTHORIZED") {
                dispense.setEnabled(true);
                finishedGoodKey = data.getProperty("FinishedGoodKey", selectedRowIndex);
                approvedQty = data.getProperty("ApprovedQuantity", selectedRowIndex);
            } else {
                approve.setEnabled(false);
                dispense.setEnabled(false);
                finishedGoodKey = null;
                approvedQty = null;
            }
        });

        function clearAllfields() {
            pricePerText.setValue("");
            customerOrderNumberCombo.setValue("");
            customerOrderDateText.setValue("");
            shippingRemarksText.setValue("");
            shippingInformationText.setValue("");
        }
        layoutUnit1.createRow(productNameLabel, productNameCombo, batchNumberLabel, batchNumberText);
        layoutUnit1.createRow(plannedQtyLabel, plannedQtyText, pricePerLabel, pricePerText);
        layoutUnit1.createRow(customerNameLabel, customerNameCombo, customerOrderNumberLabel, customerOrderNumberCombo);
        layoutUnit1.createRow(customerOrderDateLabel, customerOrderDateText, deliveryDateLabel, deliveryDateText);
        layoutUnit1.createRow(shippingRemarksLabel, shippingRemarksText, shippingInformationLabel, shippingInformationText);
        layoutUnit1.createRow(stripPerBoxLabel, stripPerBoxText, tablePerStripLabel, tablePerStripText);
        layoutUnit1.createRow(boxQuantityLabel, boxQuantityText);
        layoutUnit1.createRow(sampleLabel, addWeighing, approve, dispense);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        layoutUnit1.createRow(serverResponseMLC);
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(finishedTable);
        layoutUnit1.createRow(selectedListBoxMLC1);
        return layoutUnit1;
    }
});