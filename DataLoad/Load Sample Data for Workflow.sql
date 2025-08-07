---The below insert statement will load sample Data for the application


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('Receiving','Receiving');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('Assembly','Assembly');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('ICT','Integration');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('Receiving_Rework','Receiving Rework');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('Assembly_Rework','Assembly Rework');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('ICT_Rework','Integration Rework');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('FT','Functional Testing');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Operation" ("OperationName","OperationDescription")  values('Shipping','Ship');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Factory" ("FactoryName","FactoryDescription") values('LaptopFactory1','LaptopFactory1');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Equipment" ("EquipmentName","EquipmentDescription") values('LaptopCreator1','LaptopCreator 1');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.WorkCenter" ("WorkCenterName","WorkCenterDescription") values('LaptopCenter1','Laptop Center 1');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Workflow" ("WorkflowName","WorkflowDescription") values('LaptopWorkflow1','Laptop Workflow 1');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.ProductionLine" ("ProductionLineName","ProductionLineDescription") values('LaptopLine1','Laptop Line 1');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('ReceivingCertificate','Receiving');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('AssemblyCertificate','Assembly');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('ICTCertificate','Integration');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('Receiving_ReworkCertificate','Receiving Rework');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('Assembly_ReworkCertificate','Assembly Rework');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('ICT_ReworkCertificate','Integration Rework');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('FTCertificate','Functional Testing');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Certification" ("CertificationName","CertificationDescription")  values('ShippingCertificate','Ship');


