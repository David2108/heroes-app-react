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
                    breadcrumbs.map(({ label, to }) => (
                        <div className='flex items-center'>
                            <BreadcrumbItem>
                                <BreadcrumbSeparator>
                                    <ChevronRight />
                                </BreadcrumbSeparator>
                                <BreadcrumbLink asChild>
                                    <Link to={to}>
                                        {label}
                                    </Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                        </div>
                    ))
                }

                <BreadcrumbSeparator>
                    <ChevronRight />
                </BreadcrumbSeparator>

                <BreadcrumbItem>
                    <BreadcrumbLink className='text-black'>
                        {currentPage}
                    </BreadcrumbLink>
                </BreadcrumbItem>


            </BreadcrumbList>
        </Breadcrumb>)
}
