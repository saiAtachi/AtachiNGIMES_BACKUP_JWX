sap.ui.jsview("com.atachi.base.shopfloor.contextQC", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.contextQC";
    },
    createContent: function(oController) {
        var operationNameLabel = new sap.ui.commons.Label({ text: "OperationQC Name:" });
        operationNameTF = new sap.ui.commons.DropdownBox({
            tooltip: "Operation Name",
            editable: true
        });
        operationTemplate = new sap.ui.core.ListItem({ text: "{operationunitRows>OperationName}" });
        operationNameTF.unbindItems();
        var OperationMapData = {};
        OperationMapData.EntityName = "OperationQC";
        OperationMapData.Projection = { OperationName: true };
        operationModel = new sap.ui.model.json.JSONModel();
        OperationMapData.schemaName = schemaPackName;
        OperationMapData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(OperationMapData),
            dataType: "json",
            success: function(data) {
                operationModel.setData({ operationunitRows: data });
                sap.ui.getCore().setModel(operationModel, "operationunitRows");
                operationNameTF.bindItems("operationunitRows>/operationunitRows", operationTemplate);
            }
        });
        serverResponseTV = new sap.ui.commons.TextView({ tooltip: "Results" });
        var createContextGotoApp = new sap.ui.commons.Button({
            text: "Create ContextQC",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createContextApp
        });
        // this function is use to refresh context.
        function createContextApp() {
            SHOPFLOOR_OPERATION_NAME = operationNameTF.getValue();
            shopfloorTab.setTitle(new sap.ui.core.Title({
                text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ]",
                icon: "images/shopping.png"
            }));
            serverResponseTV.setText("Context Created " + SHOPFLOOR_OPERATION_NAME + " Successfully");
        }
        // this is use to set layout of context.
        var ContextQClayoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '550px',
            height: '150px',
            columns: 3,
            widths: ['140px', '150px', '50px']
        });
        var createContextQCCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        createContextQCCellMLC.setColSpan(2);
        ContextQClayoutUnit.createRow(operationNameLabel, operationNameTF);
        createContextQCCellMLC.addContent(createContextGotoApp);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(5);
        ContextQClayoutUnit.createRow(createContextQCCellMLC);
        serverResponseMLC.addContent(serverResponseTV);
        ContextQClayoutUnit.createRow(serverResponseMLC);
        return ContextQClayoutUnit;
    }
});