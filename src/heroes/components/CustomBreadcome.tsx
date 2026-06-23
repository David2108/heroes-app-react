import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ChevronRight } from 'lucide-react';
import { Fragment } from 'react';
import { Link } from 'react-router';

interface Breadcrumb {
    label: string;
    to: string;
}

interface Props {
    currentPage: string;
    breadcrumbs?: Breadcrumb[];
}

export const CustomBreadcome = ({ currentPage, breadcrumbs = [] }: Props) => {

    return (
        <Breadcrumb className='my-5'>
            <BreadcrumbList>

                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link to={'/'}>
                            Home
                        </Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>

                {
                    breadcrumbs.map(({ label, to }, index) => (
                        <Fragment key={index}>
                            <BreadcrumbSeparator>
                                <ChevronRight />
                            </BreadcrumbSeparator>
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild>
                                    <Link to={to}>
                                        {label}
                                    </Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                        </Fragment>
                    ))
                }

                <BreadcrumbSeparator>
                    <ChevronRight />
                </BreadcrumbSeparator>

                <BreadcrumbItem>
                    <BreadcrumbPage className='text-black'>
                        {currentPage}
                    </BreadcrumbPage>
                </BreadcrumbItem>


            </BreadcrumbList>
        </Breadcrumb>)
}
