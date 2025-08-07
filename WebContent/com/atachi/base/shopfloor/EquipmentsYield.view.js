var YCR_PANEL_OBJ1 = null;
var EQUIPMENT_NAME = null;
var SHIFT = null;
var UNIT = null;
var COLLECTED_DATE = null
var shiftPanel = null;
var button = [];
var ycrViewMLC1 = null;
sap.ui.jsview("com.atachi.base.shopfloor.EquipmentsYield", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.EquipmentsYield";
    },
    createContent: function(oController) {
        var data = {
            dataValue: new Date()
        };
        var oModel = new sap.ui.model.json.JSONModel();
        oModel.setData(data);
        sap.ui.getCore().setModel(oModel);
        ycrViewMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['120px', '160px', '160px', '160px', '160px']
        });
        var tablelayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['120px', '160px', '160px', '160px', '160px']
        });
        var buttonlayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['160px', '160px', '160px', '160px', '160px']
        });
        var shiftlayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['160px', '160px', '160px', '160px', '160px']
        });
        onLoadData();
        var shiftLabel = new sap.ui.commons.Label({
            text: "Select Shift:",
            labelFor: "shiftDropbox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var shiftDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        shiftDropBox.clearHistory();
        shiftDropBox.setPlaceholder("Select Shift");
        //shiftDropBox.removeAllItems();
        var oItem4 = new sap.ui.core.ListItem();
        oItem4.setText("Shift A");
        shiftDropBox.addItem(oItem4);
        var oItem5 = new sap.ui.core.ListItem();
        oItem5.setText("Shift B");
        shiftDropBox.addItem(oItem5);
        var oItem6 = new sap.ui.core.ListItem();
        oItem6.setText("Shift C");
        shiftDropBox.addItem(oItem6);
        var unitLabel = new sap.ui.commons.Label({
            text: "Select ProductionLine:",
            labelFor: "unitDropbox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var unitDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 8
        });
        unitDropBox.setPlaceholder("Select ProductionLine");
        var oItem1 = new sap.ui.core.ListItem();
        oItem1.setText("Line 1");
        unitDropBox.addItem(oItem1);
        var oItem1 = new sap.ui.core.ListItem();
        oItem1.setText("Line 2");
        unitDropBox.addItem(oItem1);
        var startDateLabel = new sap.ui.commons.Label({
            text: "Select Date:",
            labelFor: "startDateDropBox"
        });
        // this variable is use to create reasonCodes select
        // dropdownbox.
        var startDateDropBox = new sap.ui.commons.DatePicker({
            width: "10em",
            value: {
                path: "/dataValue",
                readonly: "true",
                type: new sap.ui.model.type.Date({
                    pattern: "yyyy-MM-dd"
                }) //strictParsing: true
            }
        }).setTooltip("Select Date");
        layout.createRow(unitLabel, unitDropBox);
        layout.createRow(shiftLabel, shiftDropBox);
        layout.createRow(startDateLabel, startDateDropBox);
        console.log("hi............");
        
        function onLoadData() {
        	var viewData={};
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/GetEquipments.xsjs",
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
                    var i;
                    for (i = 0; i < data.length; i++) {
                        button[i] = new sap.ui.commons.Button({
                            text: data[i].EquipmentName,
                            style: sap.ui.commons.ButtonStyle.Accept,
                            width: '200px',
                            height: '50px',
                            press: function(evt) {
                                console.log(this.getText());
                                EQUIPMENT_NAME = this.getText();
                                SHIFT = shiftDropBox.getValue();
                                UNIT = unitDropBox.getValue();
                                COLLECTED_DATE = startDateDropBox.getValue();
                                for (var i = 0; i < button.length; i++) {
                                    if (button[i].getText() == this.getText()) {
                                        button[i].setEnabled(true);
                                        button[i].setStyled(true);
                                    } else {
                                        button[i].setEnabled(false);
                                    }
                                } {
                                    sap.ui.core.BusyIndicator.show(0);
                                }
                                YCR_PENAL_OBJ1 = createPanelAndView("Yield calculation and Reconciliation", "com.atachi.base.shopfloor.bmr.GETYCR");
                                ycrViewMLC1.removeAllContent();
                                ycrViewMLC1.setColSpan(5);
                                ycrViewMLC1.addContent(YCR_PENAL_OBJ1);
                                YCR_PENAL_OBJ1.setTitle(new sap.ui.core.Title({
                                    text: "Yield calculation For::"
                                }));
                            }
                        });
                    }
                    var j = data.length % 5;
                    var k = data.length / 5;
                    var l = 0;
                    for (var i = 0; i < k; i++) {
                        console.log('remainder is.........' + j % 5);
                        buttonlayoutinner.createRow(button[l], button[l + 1], button[l + 2], button[l + 3], button[l + 4]);
                        l = l + 5;
                    }
                    if (j == 1) {
                        buttonlayoutinner.createRow(button[k * 5 + 1]);
                    } else if (j == 2) {
                        buttonlayoutinner.createRow(button[k * 5 + 1], button[k * 5 + 2]);
                    } else if (j == 3) {
                        buttonlayoutinner.createRow(button[k * 5 + 1], button[k * 5 + 2], button[k * 5 + 3]);
                    } else if (j == 4) {
                        buttonlayoutinner.createRow(button[k * 5 + 1], button[k * 5 + 2], button[k * 5 + 3], button[k * 5 + 3]);
                    }
                },
                error: function(jqXHR, textStatus, errorThrown) {
                    alert(textStatus + ': ' + errorThrown);
                }
            });
        }
        var innerLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
        innerLayoutcell.setColSpan(5);
        var buttonPanel = new sap.ui.commons.Panel();
        buttonPanel.setTitle(new sap.ui.core.Title({
            text: "Equipments",
            width: "100%",
        }));
        buttonPanel.addButton(new sap.ui.commons.Button({
            text: 'Cancel Selection',
            press: function(evt) {
                console.log(shiftDropBox.getValue());
                console.log(unitDropBox.getValue());
                console.log(startDateDropBox.getValue());
                for (var i = 0; i < button.length; i++) {
                    button[i].setEnabled(true);
                    button[i].setStyled(true);
                }
                ycrViewMLC1.removeAllContent();
            }
        }));
        buttonPanel.setHeight("300px");
        buttonPanel.addContent(buttonlayoutinner);
        innerLayoutcell.addContent(buttonPanel);
        layout.createRow(innerLayoutcell);
        layout.createRow(ycrViewMLC1);
        return layout;
    }
});