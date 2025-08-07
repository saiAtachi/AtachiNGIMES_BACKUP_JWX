sap.ui.jsview("com.atachi.base.shopfloor.bmr.Abbreviation", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.Abbreviation";
    },
    createContent: function(oController) {
        abbreviationObjects = [];
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1040px',
            height: '200px'
        });
        abbreviationCols = {
            "cols": [{
                "ColumnName": "Abbreviation Name",
                "BindingAttribute": "AbbreviationName"
            }, {
                "ColumnName": "Full Form",
                "BindingAttribute": "AbbreviationDescription",
            }]
        };
        Abbreviation_PROJECTION = {
            AbbreviationName: true,
            AbbreviationDescription: true,
        };
        var abbreviationTable = new sap.ui.table.DataTable({
            visibleRowCount: 12,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        onitDataLoad();

        function onitDataLoad() {
            var flag = true;
            var abbreviationModel = new sap.ui.model.json.JSONModel();
            var equiLoad = {};
            equiLoad.EntityName = "Abbreviation";
            equiLoad.Projection = Abbreviation_PROJECTION;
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
                    abbreviationModel.setData({
                        rowvalue: equip,
                        abbreviationCols: abbreviationCols
                    });
                    // shop floor report print variables
                    abbreviationObjects = [];
                    var printAbbreviation = {};
                    printAbbreviation.rows = equip;
                    abbreviationObjects[abbreviationObjects.length] = printAbbreviation;
                    abbreviationTable.setModel(abbreviationModel);
                    abbreviationTable.bindAggregation("columns", "/abbreviationCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            //width : bindwidth,
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    abbreviationTable.bindRows("/rowvalue");
                }
            });
        }
        var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        selectedListBoxMLC1.setColSpan(6);
        selectedListBoxMLC1.addContent(abbreviationTable);
        layoutUnit.createRow(selectedListBoxMLC1);
        return layoutUnit;
    }
});